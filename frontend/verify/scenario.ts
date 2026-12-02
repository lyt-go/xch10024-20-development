/**
 * 行程汇编业务流的端到端场景验证（无头跑在 Node 内存种子上）。
 * 覆盖故事：北坡/南坡同名点筛选、甲乙选入冲突、确认采用、撤下两步留痕、
 * 撤下办理中的阻塞、转出依据与跨行程溯源。
 */
import {
  completeRemoval,
  confirmBundle,
  linksForBundle,
  listPendingRemovals,
  registerRemoval,
  searchUncompiledObservations,
  selectObservation,
  traceObservation,
  unselectObservation,
  withdrawBundle,
  bundleDomain,
} from '@/api/bundle-service'
import { listBundleLinks, listRows, resetBundleLinks, saveRows } from '@/data/local-store'

let failures = 0
function check(name: string, cond: boolean, detail = ''): void {
  if (cond) {
    console.log(`  ✓ ${name}`)
  } else {
    failures += 1
    console.error(`  ✗ ${name}${detail ? ` —— ${detail}` : ''}`)
  }
}
function ids(items: { id: number }[]): number[] {
  return items.map((item) => item.id)
}

const FRIDAY_START = '2026-11-27T00:00'
const FRIDAY_END_DATE_ONLY = '2026-11-27' // 只填日期，应自动覆盖到当天 23:59:59
const JIA = 4 // 周五北坡行程（甲）
const YI = 5 // 周五南坡行程（乙）
const V_NORTH_AM = 4 // 北坡 08:40
const V_NORTH_PM = 5 // 北坡 15:12
const V_SOUTH_AM = 6 // 南坡 09:05（周五）
const V_SOUTH_THU = 7 // 南坡（周四，时段外）

function reset(): void {
  resetBundleLinks()
}

/** 把指定行程恢复为草稿，供后续场景重新演练（关系与行程行分开持久化，需分别复位）。 */
function reopenBundles(ids: number[]): void {
  const current = listRows('bundle')
  saveRows(
    'bundle',
    current.map((row) =>
      ids.includes(Number(row.id))
        ? { ...row, status: '草稿', pending: true, abnormal: false }
        : row,
    ),
  )
}

console.log('\n=== 场景一：北坡别名筛选只命中北坡且属于当天的观察 ===')
reset()
const north = searchUncompiledObservations(JIA, {
  alias: '北坡',
  start: FRIDAY_START,
  end: FRIDAY_END_DATE_ONLY,
})
check('北坡别名 + 周五时段只返回北坡两条观察', JSON.stringify(ids(north)) === JSON.stringify([4, 5]), JSON.stringify(ids(north)))
check('结果均为可汇编状态', north.every((item) => item.status === '可汇编'))
check('下午 15:12 的观察在「只填结束日期」时仍被命中', ids(north).includes(V_NORTH_PM))

const south = searchUncompiledObservations(YI, {
  alias: '南坡',
  start: FRIDAY_START,
  end: FRIDAY_END_DATE_ONLY,
})
check('南坡别名只命中周五南坡观察，周四同点观察被时段排除', JSON.stringify(ids(south)) === JSON.stringify([6]), JSON.stringify(ids(south)))

const northWide = searchUncompiledObservations(JIA, { alias: '北坡', start: '', end: '' })
check('不填时段时北坡别名仍不会捞出南坡同名点', ids(northWide).every((id) => [V_NORTH_AM, V_NORTH_PM].includes(id)))

console.log('\n=== 场景二：同一观察被两份行程暂选，乙率先确认 ===')
reset()
const s1 = selectObservation({ bundleId: JIA, module: 'visit', observationId: V_NORTH_AM, operator: '甲' })
check('甲暂选成功', s1.ok, s1.message)
const afterJia = searchUncompiledObservations(JIA, { alias: '北坡', start: FRIDAY_START, end: FRIDAY_END_DATE_ONLY })
const jiaRow = afterJia.find((item) => item.id === V_NORTH_AM)
check('甲重新搜索时该观察显示「本行程暂选」', jiaRow?.status === '本行程暂选')

const s2 = selectObservation({ bundleId: YI, module: 'visit', observationId: V_NORTH_AM, operator: '乙' })
check('草稿期乙也可暂选同一条观察', s2.ok, s2.message)
const fromJiaView = searchUncompiledObservations(JIA, { alias: '北坡', start: FRIDAY_START, end: FRIDAY_END_DATE_ONLY })
const conflictRow = fromJiaView.find((item) => item.id === V_NORTH_AM)
check('甲视角显示双方暂选的竞争关系并标注乙行程', conflictRow?.status === '多方暂选' && conflictRow.bundleId === JIA && conflictRow.hint.includes('乙'))

const yiConfirm = confirmBundle(YI, '乙')
check('乙率先确认行程，1 条观察生效', yiConfirm.ok && yiConfirm.adopted === 1, yiConfirm.message)
const adoptedLink = listBundleLinks().find(
  (link) => link.observationId === V_NORTH_AM && link.bundleId === YI,
)
check('乙行程中的关系为已采用', adoptedLink?.status === '已采用')

console.log('\n=== 场景三：甲重开汇编列表核对占用情况，确认时冲突项不计入 ===')
const jiaLinksBefore = linksForBundle(JIA)
check('甲的行程仍保留自己的暂选关系', jiaLinksBefore.some((link) => link.observationId === V_NORTH_AM && link.status === '暂选'))
const blockedView = searchUncompiledObservations(JIA, { alias: '北坡', start: FRIDAY_START, end: FRIDAY_END_DATE_ONLY })
const blockedRow = blockedView.find((item) => item.id === V_NORTH_AM)
check('未汇编结果标明该观察已在乙行程生效、不可勾选', blockedRow?.status === '已被有效汇编' && blockedRow.bundleId === YI)

// 甲再补选一条北坡下午观察，然后确认整份行程
const s3 = selectObservation({ bundleId: JIA, module: 'visit', observationId: V_NORTH_PM, operator: '甲' })
check('甲补选范围内尚可选的观察成功', s3.ok, s3.message)
const duplicate = selectObservation({ bundleId: JIA, module: 'visit', observationId: V_NORTH_AM, operator: '甲' })
check('已被有效汇编的观察拒绝再次选入', !duplicate.ok && duplicate.message.includes('不能重复计入'))

const jiaConfirm = confirmBundle(JIA, '甲')
check('甲确认：1 条采用、1 条冲突失效', jiaConfirm.adopted === 1 && jiaConfirm.conflicts === 1, jiaConfirm.message)
const jiaLinksAfter = linksForBundle(JIA)
const conflictLink = jiaLinksAfter.find((link) => link.observationId === V_NORTH_AM)
check('冲突关系带冲突来源（乙行程与选入记录号）', conflictLink?.status === '冲突失效' && conflictLink.conflictWith?.bundleId === YI)
check('同一条观察全局只有一条已采用关系（不会计入两份汇编）', listBundleLinks().filter((link) => link.observationId === V_NORTH_AM && link.status === '已采用').length === 1)
const adoptedPm = jiaLinksAfter.find((link) => link.observationId === V_NORTH_PM)
check('北坡下午观察在甲行程正常采用', adoptedPm?.status === '已采用')

console.log('\n=== 场景四：再次按原范围搜索，已生效观察退出可选结果，溯源可回查 ===')
const again = searchUncompiledObservations(JIA, { alias: '北坡', start: FRIDAY_START, end: FRIDAY_END_DATE_ONLY })
check('两条北坡观察都不再是可汇编状态', again.every((item) => item.status !== '可汇编'))
const trace4 = traceObservation('visit', V_NORTH_AM)
check('溯源包含乙采用、甲冲突两条关联', trace4.length === 2 && trace4.some((l) => l.bundleId === YI && l.status === '已采用') && trace4.some((l) => l.bundleId === JIA && l.status === '冲突失效'))
check('溯源事件含采用与冲突留痕', trace4.flatMap((l) => l.events).some((e) => e.action === '确认采用') && trace4.flatMap((l) => l.events).some((e) => e.action === '选入冲突'))

console.log('\n=== 场景五：负责人撤下（两步留痕），办理中观察仍不可选 ===')
const emptyReason = registerRemoval({ linkId: adoptedLink!.id, operator: '负责人周岚', reason: '   ' })
check('撤下原因必填', !emptyReason.ok)
const openRemoval = registerRemoval({ linkId: adoptedLink!.id, operator: '负责人周岚', reason: '现场复核发现该观察点位归属需调整' })
check('登记撤下成功并进入办理中', openRemoval.ok, openRemoval.message)
check('撤下办理中事项出现在待办看板', listPendingRemovals().some((link) => link.id === adoptedLink!.id))
const duringRemoval = searchUncompiledObservations(JIA, { alias: '北坡', start: FRIDAY_START, end: FRIDAY_END_DATE_ONLY })
const duringRow = duringRemoval.find((item) => item.id === V_NORTH_AM)
check('未汇编列表尚未更新时该观察显示撤下办理中、不可勾选', duringRow?.status === '撤下办理中')

// 甲需要先开一份仍可编辑的新行程来承接（场景五里甲行程已确认，故新建草稿行程）
const bundleRows = listRows('bundle')
const newBundleId = Math.max(...bundleRows.map((row) => Number(row.id))) + 1
saveRows('bundle', [
  ...bundleRows,
  {
    id: newBundleId,
    status: '草稿',
    pending: true,
    abnormal: false,
    行程名称: '北坡补录行程（甲）',
    覆盖日期: '2026-11-27',
    汇编人员: '甲',
    登记编号: `BUND-000${newBundleId}`,
    负责人: '周岚',
    生效版本: 'v1',
    附注: '',
  },
])
const blockedSelect = selectObservation({ bundleId: newBundleId, module: 'visit', observationId: V_NORTH_AM, operator: '甲' })
check('撤下未办完时甲无法选入该观察', !blockedSelect.ok && blockedSelect.message.includes('撤下尚未办完'))

console.log('\n=== 场景六：办完撤下后观察回到未汇编池，甲重新选入并带转出依据 ===')
const finish = completeRemoval({ linkId: adoptedLink!.id, operator: '负责人周岚' })
check('完成撤下成功', finish.ok, finish.message)
check('撤下待办清空', listPendingRemovals().length === 0)
const reopened = searchUncompiledObservations(newBundleId, { alias: '北坡', start: FRIDAY_START, end: FRIDAY_END_DATE_ONLY })
const backRow = reopened.find((item) => item.id === V_NORTH_AM)
check('办完撤下且未重新选入时，观察重新出现在未汇编搜索', backRow?.status === '可汇编')

const reselect = selectObservation({ bundleId: newBundleId, module: 'visit', observationId: V_NORTH_AM, operator: '甲' })
check('甲重新选入成功', reselect.ok, reselect.message)
const newLink = listBundleLinks().find((link) => link.bundleId === newBundleId && link.observationId === V_NORTH_AM)
check('新关系记录转出乙行程的依据（旧汇编、撤下时间、原因）', newLink?.transferredFrom?.bundleId === YI && !!newLink.transferredFrom.removedAt && newLink.transferredFrom.reason.includes('点位归属'))

const finalConfirm = confirmBundle(newBundleId, '甲')
check('甲确认补录行程，观察在新行程生效', finalConfirm.ok && finalConfirm.adopted === 1, finalConfirm.message)
const finalSearch = searchUncompiledObservations(newBundleId, { alias: '北坡', start: FRIDAY_START, end: FRIDAY_END_DATE_ONLY })
check('甲确认后该观察不再显示为未汇编', finalSearch.find((item) => item.id === V_NORTH_AM)?.status === '已被有效汇编')

const finalTrace = traceObservation('visit', V_NORTH_AM)
const yiOldLink = finalTrace.find((link) => link.bundleId === YI)
check('乙的旧行程仍可查到采用时间与撤下时间', yiOldLink?.status === '已撤下' && !!yiOldLink.removalOpenedAt && !!yiOldLink.removalClosedAt)
check('旧行程留痕包含登记撤下与完成撤下两个动作', yiOldLink?.events.some((e) => e.action === '登记撤下') && yiOldLink.events.some((e) => e.action === '完成撤下'))
const finalLink = finalTrace.find((link) => link.bundleId === newBundleId)
check('新行程保留来源快照与转入事件', finalLink?.status === '已采用' && finalLink.events.some((e) => e.action === '选入' && e.detail.includes('撤下后转入')))

console.log('\n=== 场景七：撤下办理中若强行确认行程，冲突项不能计入（防御性规则）===')
reset()
reopenBundles([JIA, YI])
// 故事分支 B 的时序：甲先暂选 → 乙也暂选并率先确认 → 乙登记撤下但未办完 → 甲尝试确认。
selectObservation({ bundleId: JIA, module: 'visit', observationId: V_SOUTH_AM, operator: '甲' })
selectObservation({ bundleId: YI, module: 'visit', observationId: V_SOUTH_AM, operator: '乙' })
confirmBundle(YI, '乙')
const yiAdopted = listBundleLinks().find(
  (link) => link.bundleId === YI && link.observationId === V_SOUTH_AM && link.status === '已采用',
)!
registerRemoval({ linkId: yiAdopted.id, operator: '负责人周岚', reason: '等待补充材料' })
const stillBlocked = selectObservation({ bundleId: JIA, module: 'visit', observationId: V_SOUTH_AM, operator: '甲' })
check('撤下办理中重复选入仍被拒绝', !stillBlocked.ok && stillBlocked.message.includes('撤下尚未办完'))
const defensive = bundleDomain.confirmBundleLinks(listBundleLinks(), listRows('bundle'), { bundleId: JIA, operator: '甲' })
check('办理中确认行程：甲的暂选冲突失效、不计入甲汇编', defensive.conflicts.length === 1 && defensive.adopted.length === 0)
check('冲突说明指明撤下还差完成步骤', defensive.conflicts[0].events.at(-1)?.detail.includes('撤下尚未办完'))
check('待办看板仍能看出还差「完成撤下」', listPendingRemovals().length === 1)
check('甲的行程本身仍停留在可编辑状态，办完后可继续', listRows('bundle').find((r) => Number(r.id) === JIA)?.status === '草稿')
completeRemoval({ linkId: yiAdopted.id, operator: '负责人周岚' })
// 甲那份冲突失效的关系保留，但观察已无占用；在原草稿行程重新选入并确认。
const againSelect = selectObservation({ bundleId: JIA, module: 'visit', observationId: V_SOUTH_AM, operator: '甲' })
check('办完撤下后甲可在原草稿行程继续选入', againSelect.ok, againSelect.message)
const secondConfirm = confirmBundle(JIA, '甲')
check('甲随后确认行程，观察在原行程生效', secondConfirm.ok && secondConfirm.adopted === 1, secondConfirm.message)

console.log('\n=== 场景八：退选、行程撤回释放与已确认行程不可再编辑 ===')
reset()
reopenBundles([JIA, YI])
const sel = selectObservation({ bundleId: JIA, module: 'visit', observationId: V_NORTH_PM, operator: '甲' })
const tempLink = listBundleLinks().find((link) => link.bundleId === JIA && link.observationId === V_NORTH_PM)!
const unsel = unselectObservation({ bundleId: JIA, linkId: tempLink.id, operator: '甲' })
check('草稿期可退选暂选观察', unsel.ok && !listBundleLinks().some((link) => link.id === tempLink.id))

selectObservation({ bundleId: YI, module: 'visit', observationId: V_SOUTH_AM, operator: '乙' })
confirmBundle(YI, '乙')
const editAfterConfirm = selectObservation({ bundleId: YI, module: 'visit', observationId: V_NORTH_AM, operator: '乙' })
check('已确认行程不能再选入观察', !editAfterConfirm.ok && editAfterConfirm.message.includes('草稿或待确认'))

const withdraw = withdrawBundle(YI, '负责人周岚')
check('撤回已确认行程成功并释放其观察', withdraw.ok)
const freed = searchUncompiledObservations(JIA, { alias: '南坡', start: FRIDAY_START, end: FRIDAY_END_DATE_ONLY })
check('被撤回行程下的观察回到未汇编池', freed.some((item) => item.id === V_SOUTH_AM && item.status === '可汇编'))
const withdrawnTrace = traceObservation('visit', V_SOUTH_AM)
check('撤回动作在旧关系上留痕', withdrawnTrace.some((link) => link.events.some((e) => e.action === '随行程撤回')))

console.log(`\n${failures === 0 ? '全部场景通过 ✅' : `存在 ${failures} 个失败断言 ❌`}`)
process.exit(failures === 0 ? 0 : 1)
