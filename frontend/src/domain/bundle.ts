import { BUNDLE_LINK_STATUSES } from '@/data/types'
import type {
  BundleLink,
  BundleLinkEvent,
  BundleLinkStatus,
  EntryRow,
  UncompiledObservation,
  UncompiledQuery,
} from '@/data/types'

export const MODULE = 'bundle'
export const ENTITY = '行程汇编'
export const NAME = '行程汇编'
export const OPERATION_TERM = '确认汇编'
export const FIELDS = ['行程名称', '覆盖日期', '汇编人员', '登记编号', '负责人', '生效版本', '附注']
export const REQUIRED_FIELDS = ['行程名称', '覆盖日期', '汇编人员']
export const STATUS_ORDER = ['草稿', '待确认', '已确认', '已撤回']
export const ACTION_RULES: Record<string, string> = { 确认汇编: '已确认', 提交确认: '待确认', 撤回记录: '已撤回' }

/** 承载现场观察的模块：当前为到访记录，后续可扩展其他现场日志模块。 */
export const OBSERVATION_MODULES = ['visit'] as const

/** 一条观察会阻止其回到未汇编池的关系状态（生效中或撤下流程尚未办完）。 */
export const BLOCKING_LINK_STATUSES: BundleLinkStatus[] = ['已采用', '撤下办理中']
/** 行程仍可编辑（允许选入/退选）的汇编状态。 */
export const EDITABLE_BUNDLE_STATUSES = ['草稿', '待确认']

export function validate(values: Record<string, string>): string[] {
  return REQUIRED_FIELDS.filter((field) => !values[field]?.trim())
}

export function actionTarget(action: string): string | undefined {
  return ACTION_RULES[action]
}

export function domainSnapshot(rows: EntryRow[]) {
  return {
    module: MODULE,
    entity: ENTITY,
    artifact: `${ENTITY}状态记录`,
    count: rows.length,
    abnormal: rows.filter((row) => row.abnormal).length,
    byStatus: Object.fromEntries(
      STATUS_ORDER.map((status) => [status, rows.filter((row) => row.status === status).length]),
    ),
  }
}

// ===== 基础工具 =====

export function nowStamp(): string {
  return new Date().toISOString()
}

function nextLinkId(links: BundleLink[]): number {
  return links.reduce((max, link) => Math.max(max, Number(link.id) || 0), 0) + 1
}

function text(row: EntryRow, field: string): string {
  return String(row[field] ?? '').trim()
}

/** 观察时刻归一化为可比较的 14 位数字串（yyyyMMddHHmmss），无法解析时退化为原值比较。 */
function timeKey(value: string): string {
  const digits = value.replace(/[^0-9]/g, '')
  return digits.length >= 8 ? digits.padEnd(14, '0').slice(0, 14) : value
}

/** 时段上限只填日期时，自动补到当天 23:59:59，保证「按天」搜索覆盖全天。 */
function normalizeEnd(end: string): string {
  const trimmed = end.trim()
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    return `${trimmed}T23:59:59`
  }
  return trimmed
}

export function withinPeriod(moment: string, start: string, end: string): boolean {
  const key = timeKey(moment)
  const s = start.trim() ? timeKey(start.trim()) : ''
  const e = end.trim() ? timeKey(normalizeEnd(end)) : ''
  if (s && key < s) return false
  if (e && key > e) return false
  return true
}

/** 点位别名检索：命中观察自带别名，或点位台账中同别名的点位（含区域限定）。 */
export function aliasMatched(
  row: EntryRow,
  alias: string,
  siteRows: EntryRow[],
): boolean {
  const keyword = alias.trim()
  if (!keyword) return true
  const ownAlias = text(row, '点位别名')
  const ownName = text(row, '点位名称')
  if (ownAlias.includes(keyword) || ownName.includes(keyword)) return true
  const siteHit = siteRows.find((site) => {
    const siteAlias = text(site, '点位别名')
    const siteName = text(site, '点位名称')
    return siteAlias.includes(keyword) || siteName.includes(keyword)
  })
  if (!siteHit) return false
  // 同名点必须用别名区分：台账命中后，区域也要对得上，避免北坡别名捞出南坡观察。
  const region = text(siteHit, '区域名称')
  return !region || text(row, '区域名称') === region
}

function snapshotOf(row: EntryRow) {
  return {
    点位名称: text(row, '点位名称'),
    点位别名: text(row, '点位别名'),
    区域名称: text(row, '区域名称'),
    观察时刻: text(row, '到访时刻'),
    观察人员: text(row, '观察人员'),
  }
}

function findLinks(links: BundleLink[], module: string, id: number): BundleLink[] {
  return links.filter((link) => link.observationModule === module && link.observationId === id)
}

function bundleNameOf(bundles: EntryRow[], bundleId: number): string {
  const bundle = bundles.find((item) => Number(item.id) === bundleId)
  return bundle ? text(bundle, '行程名称') : `汇编#${bundleId}`
}

function pushEvent(link: BundleLink, action: string, operator: string, detail: string, at = nowStamp()): void {
  const event: BundleLinkEvent = { at, action, operator, detail }
  link.events.push(event)
  link.updatedAt = at
}

// ===== 未汇编观察检索 =====

/**
 * 按点位别名与观察时段检索未汇编现场观察。
 * 只有已确认的观察进入候选；已被有效汇编采用、或撤下尚未办完的观察不会出现在可选结果中，
 * 但会以不可勾选状态返回，说明它当前卡在哪份汇编/哪一步，便于汇编员核对。
 */
export function searchUncompiled(
  query: UncompiledQuery,
  context: {
    links: BundleLink[]
    bundles: EntryRow[]
    rowsByModule: Record<string, EntryRow[]>
    sites: EntryRow[]
    currentBundleId: number
  },
): UncompiledObservation[] {
  const { links, bundles, rowsByModule, sites, currentBundleId } = context
  const result: UncompiledObservation[] = []
  for (const moduleName of OBSERVATION_MODULES) {
    const rows = rowsByModule[moduleName] ?? []
    for (const row of rows) {
      if (row.status !== '已确认') continue
      const moment = text(row, '到访时刻')
      if (!withinPeriod(moment, query.start, query.end)) continue
      if (!aliasMatched(row, query.alias, sites)) continue
      const related = findLinks(links, moduleName, Number(row.id))
      const blocker = related.find((link) => isBlocking(link.status))
      const base = {
        module: moduleName,
        id: Number(row.id),
        点位名称: text(row, '点位名称'),
        点位别名: text(row, '点位别名'),
        区域名称: text(row, '区域名称'),
        观察时刻: moment,
        观察人员: text(row, '观察人员'),
      }
      if (blocker) {
        const bundleName = bundleNameOf(bundles, blocker.bundleId)
        if (blocker.status === '撤下办理中') {
          result.push({
            ...base,
            status: '撤下办理中',
            linkId: blocker.id,
            bundleId: blocker.bundleId,
            bundleName,
            hint: `「${bundleName}」已登记撤下但尚未办完，完成撤下后才可重新选入`,
          })
        } else {
          result.push({
            ...base,
            status: '已被有效汇编',
            linkId: blocker.id,
            bundleId: blocker.bundleId,
            bundleName,
            hint: `已在「${bundleName}」中生效，需对方先完成撤下才可重新选入`,
          })
        }
        continue
      }
      // 没有占用关系时，再看是否存在暂选（可能同时存在本行程与其他行程的暂选/历史关系）。
      const minePending = related.find((link) => link.status === '暂选' && link.bundleId === currentBundleId)
      const otherPending = related.find((link) => link.status === '暂选' && link.bundleId !== currentBundleId)
      const pending = minePending ?? otherPending
      if (pending) {
        const bundleName = bundleNameOf(bundles, pending.bundleId)
        if (minePending && otherPending) {
          result.push({
            ...base,
            status: '多方暂选',
            linkId: minePending.id,
            bundleId: minePending.bundleId,
            bundleName,
            hint: `本行程与「${bundleNameOf(bundles, otherPending.bundleId)}」均已暂选；对方若率先确认，本行程该条将冲突失效`,
          })
        } else if (minePending) {
          result.push({
            ...base,
            status: '本行程暂选',
            linkId: minePending.id,
            bundleId: minePending.bundleId,
            bundleName,
            hint: '已在本行程暂选，确认汇编后生效',
          })
        } else {
          result.push({
            ...base,
            status: '其他行程暂选',
            linkId: otherPending!.id,
            bundleId: otherPending!.bundleId,
            bundleName: bundleNameOf(bundles, otherPending!.bundleId),
            hint: `已被「${bundleNameOf(bundles, otherPending!.bundleId)}」暂选，对方确认后本行程将无法采用`,
          })
        }
        continue
      }
      // 无占用、无暂选：可能是从未汇编，也可能刚从某份行程撤下办完。
      const lastRemoved = related
        .filter((link) => link.status === '已撤下')
        .sort((a, b) => ((a.removalClosedAt ?? '') < (b.removalClosedAt ?? '') ? 1 : -1))[0]
      if (lastRemoved) {
        const bundleName = bundleNameOf(bundles, lastRemoved.bundleId)
        result.push({
          ...base,
          status: '可汇编',
          linkId: lastRemoved.id,
          bundleId: lastRemoved.bundleId,
          bundleName,
          hint: `已从「${bundleName}」撤下，可重新选入；选入后保留转出依据`,
        })
      } else {
        result.push({ ...base, status: '可汇编', hint: '未汇编，可勾选选入当前行程' })
      }
    }
  }
  return result.sort((a, b) => timeKey(a.观察时刻) < timeKey(b.观察时刻) ? -1 : 1)
}

// ===== 选入 / 退选 =====

export type MutationResult = { ok: boolean; message: string; link?: BundleLink }

function editableBundle(bundles: EntryRow[], bundleId: number): EntryRow | undefined {
  const bundle = bundles.find((item) => Number(item.id) === bundleId)
  if (!bundle) return undefined
  return EDITABLE_BUNDLE_STATUSES.includes(bundle.status) ? bundle : undefined
}

/**
 * 把一条现场观察选入指定行程。
 * 草稿/待确认阶段允许不同行程各自暂选；已被有效汇编占用、或撤下未办完的观察拒绝选入，
 * 保证同一条观察不会同时计入两份当前汇编。
 */
export function selectObservation(
  links: BundleLink[],
  bundles: EntryRow[],
  rowsByModule: Record<string, EntryRow[]>,
  params: { bundleId: number; module: string; observationId: number; operator: string },
): MutationResult {
  const { bundleId, module, observationId, operator } = params
  const bundle = editableBundle(bundles, bundleId)
  if (!bundle) {
    return { ok: false, message: '只有草稿或待确认状态的行程才能选入观察' }
  }
  const row = (rowsByModule[module] ?? []).find((item) => Number(item.id) === observationId)
  if (!row) {
    return { ok: false, message: `没有找到编号为 ${observationId} 的现场观察` }
  }
  if (row.status !== '已确认') {
    return { ok: false, message: '只有已确认的现场观察才能汇编进行程' }
  }
  const existing = findLinks(links, module, observationId)
  const active = existing.find((link) => isBlocking(link.status))
  if (active?.status === '已采用') {
    return {
      ok: false,
      message: `该观察已在「${bundleNameOf(bundles, active.bundleId)}」中生效，不能重复计入本行程`,
    }
  }
  if (active?.status === '撤下办理中') {
    return {
      ok: false,
      message: `该观察在「${bundleNameOf(bundles, active.bundleId)}」的撤下尚未办完，暂不能选入`,
    }
  }
  if (existing.some((link) => link.status === '暂选' && link.bundleId === bundleId)) {
    return { ok: false, message: '该观察已在本行程暂选，无需重复选入' }
  }
  // 其他行程仍处于暂选时不拦截：双方并行暂选，谁先确认谁生效（确认阶段再裁决冲突）。
  const stamp = nowStamp()
  // 已撤下的旧关系保留不动，新关系带上转出依据；冲突失效的旧关系同样保留用于回查。
  const priorRemoved = existing
    .filter((link) => link.status === '已撤下')
    .sort((a, b) => ((a.removalClosedAt ?? '') < (b.removalClosedAt ?? '') ? 1 : -1))[0]
  const transferredFrom = priorRemoved
    ? {
        bundleId: priorRemoved.bundleId,
        linkId: priorRemoved.id,
        removedAt: priorRemoved.removalClosedAt ?? priorRemoved.updatedAt,
        reason: priorRemoved.removalReason ?? '',
      }
    : undefined
  const link: BundleLink = {
    id: nextLinkId(links),
    observationModule: module,
    observationId,
    bundleId,
    status: '暂选',
    observationSnapshot: snapshotOf(row),
    transferredFrom,
    events: [],
    createdAt: stamp,
    updatedAt: stamp,
  }
  const detail = transferredFrom
    ? `选入「${text(bundle, '行程名称')}」；由汇编#${transferredFrom.bundleId} 撤下后转入，撤下原因：${transferredFrom.reason || '未填写'}`
    : `选入「${text(bundle, '行程名称')}」（暂选，待行程确认后生效）`
  pushEvent(link, '选入', operator, detail, stamp)
  links.push(link)
  return { ok: true, message: '已选入当前行程，确认汇编后生效', link }
}

/** 退选本行程自己的暂选关系（仅草稿/待确认阶段可退）。 */
export function unselectObservation(
  links: BundleLink[],
  bundles: EntryRow[],
  params: { bundleId: number; linkId: number; operator: string },
): MutationResult {
  const { bundleId, linkId, operator } = params
  if (!editableBundle(bundles, bundleId)) {
    return { ok: false, message: '只有草稿或待确认状态的行程才能退选观察' }
  }
  const index = links.findIndex((link) => link.id === linkId)
  const link = links[index]
  if (!link) return { ok: false, message: '没有找到这条选入记录' }
  if (link.bundleId !== bundleId || link.status !== '暂选') {
    return { ok: false, message: '只能退选本行程内尚未生效的暂选观察' }
  }
  const bundle = bundles.find((item) => Number(item.id) === bundleId)
  links.splice(index, 1)
  return {
    ok: true,
    message: `已从「${bundle ? text(bundle, '行程名称') : bundleId}」退选该观察`,
  }
}

// ===== 行程确认：解决选入冲突 =====

export type ConfirmOutcome = {
  adopted: BundleLink[]
  conflicts: BundleLink[]
}

/**
 * 确认一份行程汇编：本行程的暂选关系逐条核对。
 * 若观察已被另一份行程率先确认采用，则本行程这条记为「冲突失效」并注明对方，
 * 不计入本汇编；其余暂选转为「已采用」。返回采用与冲突清单供页面提示。
 */
export function confirmBundleLinks(
  links: BundleLink[],
  bundles: EntryRow[],
  params: { bundleId: number; operator: string },
): ConfirmOutcome {
  const { bundleId, operator } = params
  const bundle = bundles.find((item) => Number(item.id) === bundleId)
  const bundleLabel = bundle ? text(bundle, '行程名称') : `汇编#${bundleId}`
  const mine = links.filter((link) => link.bundleId === bundleId && link.status === '暂选')
  const adopted: BundleLink[] = []
  const conflicts: BundleLink[] = []
  for (const link of mine) {
    // 已采用与撤下办理中都会占用观察：后者说明撤下还差「完成撤下」，本行程同样不能计入。
    const blocker = links.find(
      (other) =>
        other.id !== link.id &&
        other.observationModule === link.observationModule &&
        other.observationId === link.observationId &&
        (other.status === '已采用' || other.status === '撤下办理中'),
    )
    if (blocker) {
      link.status = '冲突失效'
      link.conflictWith = { bundleId: blocker.bundleId, linkId: blocker.id }
      const reason =
        blocker.status === '撤下办理中'
          ? `同一观察在「${bundleNameOf(bundles, blocker.bundleId)}」（选入记录#${blocker.id}）的撤下尚未办完，本行程暂不能计入，待撤下完成后可重新选入`
          : `同一观察已在「${bundleNameOf(bundles, blocker.bundleId)}」（选入记录#${blocker.id}）率先确认生效，本行程不计入`
      pushEvent(link, '选入冲突', operator, reason)
      conflicts.push(link)
    } else {
      // 观察可能经历过旧行程的撤下：采用时补上转出依据，即使暂选发生在撤下登记之前。
      if (!link.transferredFrom) {
        const priorRemoved = links
          .filter(
            (other) =>
              other.id !== link.id &&
              other.observationModule === link.observationModule &&
              other.observationId === link.observationId &&
              other.status === '已撤下',
          )
          .sort((a, b) => ((a.removalClosedAt ?? '') < (b.removalClosedAt ?? '') ? 1 : -1))[0]
        if (priorRemoved) {
          link.transferredFrom = {
            bundleId: priorRemoved.bundleId,
            linkId: priorRemoved.id,
            removedAt: priorRemoved.removalClosedAt ?? priorRemoved.updatedAt,
            reason: priorRemoved.removalReason ?? '',
          }
          pushEvent(
            link,
            '转入依据',
            operator,
            `该观察曾在汇编#${priorRemoved.bundleId} 生效后撤下（原因：${priorRemoved.removalReason || '未填写'}），撤下完成后转入本行程`,
          )
        }
      }
      link.status = '已采用'
      pushEvent(link, '确认采用', operator, `随「${bundleLabel}」确认汇编生效`)
      adopted.push(link)
    }
  }
  return { adopted, conflicts }
}

// ===== 撤下流程（两步留痕） =====

/** 负责人登记撤下：已采用关系进入「撤下办理中」，观察在此期间仍不可被其他行程选入。 */
export function registerRemoval(
  links: BundleLink[],
  params: { linkId: number; operator: string; reason: string },
): MutationResult {
  const { linkId, operator, reason } = params
  const link = links.find((item) => item.id === linkId)
  if (!link) return { ok: false, message: '没有找到这条选入记录' }
  if (link.status !== '已采用') {
    return { ok: false, message: '只有已生效的选入记录才能登记撤下' }
  }
  if (!reason.trim()) {
    return { ok: false, message: '撤下必须填写撤下原因，留痕后才能继续办理' }
  }
  const stamp = nowStamp()
  link.status = '撤下办理中'
  link.removalReason = reason.trim()
  link.removalOperator = operator
  link.removalOpenedAt = stamp
  link.removalClosedAt = undefined
  pushEvent(link, '登记撤下', operator, `负责人登记撤下，原因：${reason.trim()}；观察暂不可选，待完成撤下`, stamp)
  return { ok: true, message: '撤下事项已登记，完成撤下后观察才会回到未汇编池', link }
}

/** 完成撤下：关系落为「已撤下」并保留在旧行程中，观察重新进入未汇编池。 */
export function completeRemoval(
  links: BundleLink[],
  params: { linkId: number; operator: string },
): MutationResult {
  const { linkId, operator } = params
  const link = links.find((item) => item.id === linkId)
  if (!link) return { ok: false, message: '没有找到这条选入记录' }
  if (link.status !== '撤下办理中') {
    return { ok: false, message: '该记录没有待办完的撤下事项' }
  }
  const stamp = nowStamp()
  link.status = '已撤下'
  link.removalClosedAt = stamp
  pushEvent(
    link,
    '完成撤下',
    operator,
    `撤下办理完成，观察回到未汇编池，可被其他行程重新选入`,
    stamp,
  )
  return { ok: true, message: '撤下已完成，该观察重新出现在未汇编搜索中', link }
}

/** 行程整体被撤回时，其下生效关系一并释放为已撤下，避免观察被锁死。 */
export function releaseLinksForWithdrawnBundle(
  links: BundleLink[],
  params: { bundleId: number; operator: string },
): BundleLink[] {
  const stamp = nowStamp()
  const released: BundleLink[] = []
  for (const link of links) {
    if (link.bundleId !== params.bundleId) continue
    if (link.status === '已采用') {
      link.status = '已撤下'
      link.removalReason = link.removalReason ?? '所属行程汇编被整体撤回'
      link.removalOperator = params.operator
      link.removalClosedAt = stamp
      pushEvent(link, '随行程撤回', params.operator, '所属行程被撤回，选入关系同步撤下', stamp)
      released.push(link)
    } else if (link.status === '暂选') {
      link.status = '冲突失效'
      pushEvent(link, '随行程撤回', params.operator, '所属行程被撤回，暂选关系作废', stamp)
    }
  }
  return released
}

// ===== 查询视图 =====

/** 一份行程当前的选入清单（含暂选、采用、冲突、撤下各态），按观察时刻排序。 */
export function linksOfBundle(links: BundleLink[], bundleId: number): BundleLink[] {
  return links
    .filter((link) => link.bundleId === bundleId)
    .sort((a, b) => (timeKey(a.observationSnapshot.观察时刻) < timeKey(b.observationSnapshot.观察时刻) ? -1 : 1))
}

/** 全局尚未办完的撤下事项：用于负责人重开页面时看出还差哪一步。 */
export function pendingRemovals(links: BundleLink[]): BundleLink[] {
  return links.filter((link) => link.status === '撤下办理中')
}

/** 一条现场观察的完整流转轨迹（可能跨多份行程），旧行程的采用与撤下时间都可回查。 */
export function traceObservation(
  links: BundleLink[],
  module: string,
  observationId: number,
): BundleLink[] {
  return links
    .filter((link) => link.observationModule === module && link.observationId === observationId)
    .sort((a, b) => (a.createdAt < b.createdAt ? -1 : 1))
}

export function isBlocking(status: BundleLinkStatus): boolean {
  return BLOCKING_LINK_STATUSES.includes(status)
}

export { BUNDLE_LINK_STATUSES }
