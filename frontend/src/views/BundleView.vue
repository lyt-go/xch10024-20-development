<template>
  <section class="page bundle-page" data-module="bundle">
    <header class="page-head">
      <div>
        <h2>{{ meta.name }}</h2>
        <p class="page-desc">{{ meta.desc }}</p>
      </div>
      <div class="page-actions">
        <button class="btn primary" data-testid="open-create" type="button" @click="openCreate">
          登记{{ meta.entity }}
        </button>
        <button class="btn" data-testid="export" type="button" @click="exportRows">
          导出{{ meta.name }}清单
        </button>
      </div>
    </header>

    <div class="stat-row">
      <article class="stat-card">
        <span class="stat-label">{{ meta.metrics[0] }}</span>
        <strong class="stat-value">{{ total }}</strong>
      </article>
      <article class="stat-card">
        <span class="stat-label">{{ meta.metrics[1] }}</span>
        <strong class="stat-value">{{ countStatus('待确认') }}</strong>
      </article>
      <article class="stat-card">
        <span class="stat-label">{{ meta.metrics[2] }}</span>
        <strong class="stat-value">{{ countStatus('已确认') }}</strong>
      </article>
      <article class="stat-card">
        <span class="stat-label">撤下办理中</span>
        <strong class="stat-value">{{ pendingRemovals.length }}</strong>
      </article>
    </div>

    <p class="status-legend">
      <span v-for="item in statusSummary" :key="item.status" class="legend-item">
        {{ item.status }}：{{ item.count }}
      </span>
    </p>

    <!-- 撤下事项看板：负责人关掉页面再回来，也能立刻看出哪条观察的撤下还差「完成撤下」 -->
    <section v-if="pendingRemovals.length" class="removal-panel" data-testid="pending-removals">
      <h3>撤下办理中（{{ pendingRemovals.length }}）</h3>
      <p class="panel-tip">这些观察已登记撤下但尚未办完，仍不会出现在未汇编可选结果中。</p>
      <table class="data-table">
        <thead>
          <tr>
            <th>现场观察</th>
            <th>点位别名</th>
            <th>观察时刻</th>
            <th>原行程</th>
            <th>撤下原因 / 登记信息</th>
            <th>待办</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="link in pendingRemovals" :key="link.id" :data-testid="`pending-removal-${link.id}`">
            <td>{{ link.observationSnapshot.点位名称 }}（#{{ link.observationId }}）</td>
            <td>{{ link.observationSnapshot.点位别名 }}</td>
            <td>{{ link.observationSnapshot.观察时刻 }}</td>
            <td>{{ bundleName(link.bundleId) }}</td>
            <td>
              <div>{{ link.removalReason }}</div>
              <div class="muted-text">
                {{ link.removalOperator }} 于 {{ formatTime(link.removalOpenedAt) }} 登记撤下
              </div>
            </td>
            <td>
              <button
                class="btn primary"
                type="button"
                :data-testid="`complete-removal-${link.id}`"
                @click="finishRemoval(link.id)"
              >
                完成撤下
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </section>

    <form class="filter-bar" @submit.prevent="reload">
      <label v-for="field in filterFields" :key="field" class="filter-item">
        <span>{{ field }}</span>
        <input v-model="filters[field]" :data-testid="`filter-${field}`" :placeholder="`按${field}检索`" />
      </label>
      <button class="btn" data-testid="query" type="submit">查询</button>
      <button class="btn ghost" data-testid="reset" type="button" @click="resetFilters">重置条件</button>
    </form>

    <div class="table-scroll">
      <table class="data-table">
        <thead>
          <tr>
            <th v-for="column in meta.fields" :key="column">{{ column }}</th>
            <th>当前状态</th>
            <th>汇编工作台</th>
            <th>状态动作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in rows" :key="String(row.id)" :data-testid="`row-${row.id}`" :data-status="String(row.status)">
            <td v-for="column in meta.fields" :key="column">{{ row[column] ?? '—' }}</td>
            <td>
              <span :class="['status-badge', `badge-${row.status}`]">{{ row.status }}</span>
            </td>
            <td>
              <button
                class="link"
                type="button"
                :data-testid="`open-workbench-${row.id}`"
                @click="openWorkbench(row)"
              >
                打开汇编列表
              </button>
            </td>
            <td class="row-actions">
              <button
                v-if="row.status === '草稿' || row.status === '待确认'"
                class="link"
                type="button"
                :data-testid="`action-${row.id}-提交确认`"
                @click="genericAction('提交确认', row)"
              >
                提交确认
              </button>
              <button
                v-if="row.status === '草稿' || row.status === '待确认'"
                class="link"
                type="button"
                :data-testid="`action-${row.id}-确认汇编`"
                @click="confirmFromTable(row)"
              >
                确认汇编
              </button>
              <button
                v-if="row.status === '已确认'"
                class="link danger"
                type="button"
                :data-testid="`action-${row.id}-撤回记录`"
                @click="withdraw(row)"
              >
                撤回记录
              </button>
              <span v-if="row.status === '已撤回'" class="muted-text">已撤回</span>
            </td>
          </tr>
          <tr v-if="!rows.length">
            <td :colspan="meta.fields.length + 3" class="empty-state">
              暂无{{ meta.name }}数据，可先登记{{ meta.entity }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- 单份行程的汇编工作台 -->
    <div v-if="activeBundle" class="modal-backdrop" data-testid="workbench-modal">
      <div class="modal wide-modal">
        <header class="modal-head">
          <div>
            <h3>汇编工作台 · {{ activeBundle.行程名称 }}</h3>
            <p class="muted-text">
              汇编人员：{{ activeBundle.汇编人员 }} ｜ 覆盖日期：{{ activeBundle.覆盖日期 }} ｜
              当前状态：<span :class="['status-badge', `badge-${activeBundle.status}`]">{{ activeBundle.status }}</span>
            </p>
          </div>
          <button class="btn ghost" type="button" data-testid="close-workbench" @click="closeWorkbench">关闭</button>
        </header>

        <label class="create-field operator-field">
          <span>本次操作人（留痕使用）</span>
          <input v-model="operator" data-testid="operator-input" placeholder="默认为该行程的汇编人员" />
        </label>

        <!-- 第一步：筛选未汇编现场观察 -->
        <section class="workbench-section" data-testid="uncompiled-search">
          <h4>① 筛选未汇编观察</h4>
          <form class="filter-bar inner-filter" @submit.prevent="doSearch">
            <label class="filter-item">
              <span>点位别名（同名点按别名区分区域）</span>
              <input v-model="query.alias" data-testid="search-alias" placeholder="如：北坡云顶" />
            </label>
            <label class="filter-item">
              <span>观察时段起</span>
              <input v-model="query.start" data-testid="search-start" type="datetime-local" />
            </label>
            <label class="filter-item">
              <span>观察时段止（只填日期自动到当天末）</span>
              <input v-model="query.end" data-testid="search-end" type="datetime-local" />
            </label>
            <button class="btn primary" data-testid="search-btn" type="submit">搜索未汇编</button>
            <button class="btn ghost" data-testid="search-reset" type="button" @click="resetSearch">重置搜索</button>
          </form>

          <div v-if="searched" class="table-scroll">
            <table class="data-table">
              <thead>
                <tr>
                  <th class="check-col">选入</th>
                  <th>观察编号</th>
                  <th>点位名称</th>
                  <th>点位别名</th>
                  <th>区域</th>
                  <th>观察时刻</th>
                  <th>观察人员</th>
                  <th>汇编状态</th>
                  <th>说明</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in searchResults" :key="`${item.module}-${item.id}`" :data-testid="`search-row-${item.id}`">
                  <td>
                    <input
                      v-if="item.status === '可汇编'"
                      v-model="checkedKeys"
                      type="checkbox"
                      :value="rowKey(item)"
                      :data-testid="`check-${item.id}`"
                    />
                    <input v-else type="checkbox" disabled :title="item.hint" />
                  </td>
                  <td>#{{ item.id }}</td>
                  <td>{{ item.点位名称 }}</td>
                  <td>{{ item.点位别名 }}</td>
                  <td>{{ item.区域名称 }}</td>
                  <td>{{ item.观察时刻 }}</td>
                  <td>{{ item.观察人员 }}</td>
                  <td><span :class="['status-badge', obsBadge(item.status)]">{{ item.status }}</span></td>
                  <td class="hint-cell">{{ item.hint }}</td>
                </tr>
                <tr v-if="!searchResults.length">
                  <td colspan="9" class="empty-state">该别名与时段下没有已确认的现场观察</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div v-if="searched" class="section-actions">
            <button
              class="btn primary"
              type="button"
              data-testid="select-checked"
              :disabled="!checkedKeys.length || !editable"
              @click="selectChecked"
            >
              选入勾选观察（{{ checkedKeys.length }}）
            </button>
            <span v-if="!editable" class="muted-text">行程已确认或撤回，不能再选入</span>
          </div>
        </section>

        <!-- 第二步：本行程选入清单与溯源 -->
        <section class="workbench-section" data-testid="bundle-links">
          <h4>② 本行程选入清单（{{ currentLinks.length }}）</h4>
          <div v-for="link in currentLinks" :key="link.id" class="link-card" :data-testid="`link-card-${link.id}`">
            <div class="link-card-head">
              <div>
                <strong>
                  {{ link.observationSnapshot.点位名称 }}（#{{ link.observationId }}）·
                  {{ link.observationSnapshot.点位别名 }} · {{ link.observationSnapshot.区域名称 }}
                </strong>
                <span :class="['status-badge', linkBadge(link.status)]">{{ link.status }}</span>
              </div>
              <div class="row-actions">
                <button
                  v-if="link.status === '暂选' && editable"
                  class="link danger"
                  type="button"
                  :data-testid="`unselect-${link.id}`"
                  @click="unselect(link.id)"
                >
                  退选
                </button>
                <button
                  v-if="link.status === '已采用'"
                  class="link danger"
                  type="button"
                  :data-testid="`open-removal-${link.id}`"
                  @click="openRemoval(link.id)"
                >
                  登记撤下
                </button>
                <button
                  v-if="link.status === '撤下办理中'"
                  class="btn primary"
                  type="button"
                  :data-testid="`finish-removal-${link.id}`"
                  @click="finishRemoval(link.id)"
                >
                  完成撤下（还差这一步）
                </button>
              </div>
            </div>
            <dl class="link-meta">
              <div><dt>观察时刻</dt><dd>{{ link.observationSnapshot.观察时刻 }}</dd></div>
              <div><dt>观察人员</dt><dd>{{ link.observationSnapshot.观察人员 }}</dd></div>
              <div v-if="link.conflictWith">
                <dt>冲突来源</dt>
                <dd>
                  已在「{{ bundleName(link.conflictWith.bundleId) }}」的选入记录
                  #{{ link.conflictWith.linkId }} 中率先生效，本行程不计入
                </dd>
              </div>
              <div v-if="link.removalReason">
                <dt>撤下信息</dt>
                <dd>
                  {{ link.removalReason }}（{{ link.removalOperator }}
                  登记于 {{ formatTime(link.removalOpenedAt) }}<template v-if="link.removalClosedAt">
                    ，完成于 {{ formatTime(link.removalClosedAt) }}</template>）
                </dd>
              </div>
              <div v-if="link.transferredFrom">
                <dt>转入依据</dt>
                <dd>
                  从「{{ bundleName(link.transferredFrom.bundleId) }}」撤下后转入
                  （{{ formatTime(link.transferredFrom.removedAt) }}，撤下原因：
                  {{ link.transferredFrom.reason || '未填写' }}）
                </dd>
              </div>
            </dl>
            <!-- 跨行程溯源：同一条观察在各份汇编中的采用/冲突/撤下/转移全链路 -->
            <details class="trace-block" :data-testid="`trace-${link.id}`">
              <summary>观察流转溯源（{{ traceFor(link).length }} 条关联）</summary>
              <ul class="event-list">
                <li v-for="(traceLink, idx) in traceFor(link)" :key="traceLink.id" class="trace-link-item">
                  <div class="trace-link-title">
                    「{{ bundleName(traceLink.bundleId) }}」— {{ traceLink.status }}（选入记录#{{ traceLink.id }}）
                  </div>
                  <ul>
                    <li v-for="(event, eIdx) in traceLink.events" :key="eIdx" class="event-item">
                      {{ formatTime(event.at) }} · {{ event.action }} · {{ event.operator }} · {{ event.detail }}
                    </li>
                  </ul>
                </li>
              </ul>
            </details>
          </div>
          <p v-if="!currentLinks.length" class="empty-state inner-empty">本行程还没有选入任何现场观察</p>
          <div class="section-actions">
            <button
              v-if="editable"
              class="btn primary"
              type="button"
              data-testid="confirm-bundle"
              @click="confirmFromWorkbench"
            >
              确认行程汇编
            </button>
            <span v-else class="muted-text">该行程当前为{{ activeBundle.status }}状态，确认入口已关闭</span>
          </div>
        </section>

        <footer class="page-foot">
          <span v-if="message" :class="messageTone">{{ message }}</span>
        </footer>
      </div>
    </div>

    <!-- 撤下原因登记 -->
    <div v-if="removalLinkId !== null" class="modal-backdrop" data-testid="removal-modal">
      <form class="modal" @submit.prevent="submitRemoval">
        <h3>登记撤下现场观察</h3>
        <p class="muted-text">撤下登记后观察进入「撤下办理中」，需再执行「完成撤下」才会回到未汇编池。</p>
        <label class="create-field">
          <span>撤下原因（必填，会写入留痕）</span>
          <textarea v-model="removalReason" data-testid="removal-reason" rows="3" required></textarea>
        </label>
        <div class="page-actions">
          <button class="btn" type="button" @click="cancelRemoval">取消</button>
          <button class="btn primary" data-testid="submit-removal" type="submit">登记撤下</button>
        </div>
      </form>
    </div>

    <div v-if="showCreate" class="modal-backdrop" data-testid="create-modal">
      <form class="modal" @submit.prevent="submitCreate">
        <h3>登记{{ meta.entity }}</h3>
        <label v-for="field in meta.fields" :key="field" class="create-field">
          <span>{{ field }}</span>
          <input v-model="createValues[field]" :data-testid="`create-${field}`" :required="meta.fields.slice(0, 3).includes(field)" />
        </label>
        <div class="page-actions">
          <button class="btn" type="button" @click="showCreate = false">取消</button>
          <button class="btn primary" data-testid="submit-create" type="submit" :disabled="creating">
            {{ creating ? '提交中…' : '确认登记' }}
          </button>
        </div>
      </form>
    </div>

    <footer class="page-foot">
      <span>共 {{ total }} 条{{ meta.name }}记录</span>
      <span v-if="tableMessage" class="error-text">{{ tableMessage }}</span>
    </footer>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'

import {
  createEntry,
  downloadEntries,
  listEntries,
  moduleMeta,
  runAction as applyAction,
} from '@/api/local-service'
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
} from '@/api/bundle-service'
import type {
  BundleLink,
  EntryRow,
  UncompiledObservation,
  UncompiledQuery,
} from '@/data/types'

const meta = moduleMeta('bundle')
const rows = ref<EntryRow[]>([])
const total = ref(0)
const tableMessage = ref('')
const filters = ref<Record<string, string>>({})
const filterFields = meta.fields.slice(0, 3)
const showCreate = ref(false)
const creating = ref(false)
const createValues = ref<Record<string, string>>({})

const pendingRemovals = ref<BundleLink[]>([])

const activeBundle = ref<EntryRow | null>(null)
const operator = ref('')
const query = ref<UncompiledQuery>({ alias: '', start: '', end: '' })
const searchResults = ref<UncompiledObservation[]>([])
const searched = ref(false)
const checkedKeys = ref<string[]>([])
const currentLinks = ref<BundleLink[]>([])
const message = ref('')
const messageTone = ref('muted-text')

const removalLinkId = ref<number | null>(null)
const removalReason = ref('')

const editable = computed(
  () => activeBundle.value?.status === '草稿' || activeBundle.value?.status === '待确认',
)

const statusSummary = computed(() =>
  meta.statuses.map((status) => ({
    status,
    count: rows.value.filter((row) => String(row.status) === status).length,
  })),
)

function countStatus(status: string): number {
  return rows.value.filter((row) => row.status === status).length
}

function bundleName(id: number): string {
  const found = rows.value.find((row) => Number(row.id) === id)
  return found ? String(found.行程名称) : `汇编#${id}`
}

function rowKey(item: UncompiledObservation): string {
  return `${item.module}:${item.id}`
}

function formatTime(stamp: string | undefined): string {
  if (!stamp) return '—'
  const date = new Date(stamp)
  if (Number.isNaN(date.getTime())) return stamp
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`
}

function obsBadge(status: UncompiledObservation['status']): string {
  const map: Record<UncompiledObservation['status'], string> = {
    可汇编: 'badge-可汇编',
    本行程暂选: 'badge-暂选',
    多方暂选: 'badge-多方暂选',
    其他行程暂选: 'badge-暂选',
    已被有效汇编: 'badge-已采用',
    撤下办理中: 'badge-撤下办理中',
  }
  return map[status]
}

function linkBadge(status: BundleLink['status']): string {
  return `badge-${status}`
}

function traceFor(link: BundleLink): BundleLink[] {
  return traceObservation(link.observationModule, link.observationId)
}

async function reload() {
  tableMessage.value = ''
  try {
    const payload = await listEntries(meta.key, filters.value)
    rows.value = payload.items
    total.value = payload.total
  } catch (error) {
    tableMessage.value = error instanceof Error ? error.message : '业务列表读取失败'
  }
  pendingRemovals.value = listPendingRemovals()
}

function resetFilters() {
  filters.value = {}
  void reload()
}

async function exportRows() {
  tableMessage.value = ''
  try {
    await downloadEntries(meta.key, filters.value)
  } catch (error) {
    tableMessage.value = error instanceof Error ? error.message : '导出失败'
  }
}

function openCreate() {
  createValues.value = Object.fromEntries(meta.fields.map((field) => [field, '']))
  tableMessage.value = ''
  showCreate.value = true
}

async function submitCreate() {
  creating.value = true
  tableMessage.value = ''
  try {
    const result = await createEntry(meta.key, createValues.value)
    if (!result.ok) throw new Error(result.message)
    showCreate.value = false
    await reload()
  } catch (error) {
    tableMessage.value = error instanceof Error ? error.message : '登记失败'
  } finally {
    creating.value = false
  }
}

async function genericAction(action: string, row: EntryRow) {
  tableMessage.value = ''
  const result = await applyAction(meta.key, Number(row.id), action)
  if (!result.ok) {
    tableMessage.value = result.message
    return
  }
  await reload()
  if (activeBundle.value && Number(activeBundle.value.id) === Number(row.id)) {
    activeBundle.value = rows.value.find((item) => Number(item.id) === Number(row.id)) ?? activeBundle.value
  }
}

async function withdraw(row: EntryRow) {
  const result = withdrawBundle(Number(row.id), String(row.汇编人员 || '负责人'))
  tableMessage.value = result.message
  await reload()
}

async function confirmFromTable(row: EntryRow) {
  const result = confirmBundle(Number(row.id), String(row.汇编人员 || '负责人'))
  tableMessage.value = result.message
  await reload()
}

function openWorkbench(row: EntryRow) {
  activeBundle.value = row
  operator.value = String(row.汇编人员 || '')
  query.value = { alias: '', start: '', end: '' }
  searchResults.value = []
  searched.value = false
  checkedKeys.value = []
  message.value = ''
  messageTone.value = 'muted-text'
  currentLinks.value = linksForBundle(Number(row.id))
}

function closeWorkbench() {
  activeBundle.value = null
  removalLinkId.value = null
  void reload()
}

function flash(text: string, ok: boolean) {
  message.value = text
  messageTone.value = ok ? 'ok-text' : 'error-text'
}

function refreshWorkbench() {
  if (!activeBundle.value) return
  const bundleId = Number(activeBundle.value.id)
  currentLinks.value = linksForBundle(bundleId)
  pendingRemovals.value = listPendingRemovals()
  if (searched.value) doSearch()
  // 行程状态可能因确认而变化，重新取最新行；找不到时保留当前对象兜底。
  const latest = rows.value.find((row) => Number(row.id) === bundleId)
  if (latest) activeBundle.value = latest
}

function doSearch() {
  if (!activeBundle.value) return
  if (!query.value.alias.trim() && !query.value.start && !query.value.end) {
    flash('请至少填写点位别名或观察时段中的一个条件', false)
    return
  }
  searchResults.value = searchUncompiledObservations(Number(activeBundle.value.id), { ...query.value })
  searched.value = true
  checkedKeys.value = []
  flash(`搜索完成，共 ${searchResults.value.length} 条现场观察`, true)
}

function resetSearch() {
  query.value = { alias: '', start: '', end: '' }
  searchResults.value = []
  searched.value = false
  checkedKeys.value = []
}

function selectChecked() {
  if (!activeBundle.value) return
  const bundleId = Number(activeBundle.value.id)
  const chosen = searchResults.value.filter((item) => checkedKeys.value.includes(rowKey(item)))
  let failed = 0
  const notes: string[] = []
  for (const item of chosen) {
    const result = selectObservation({
      bundleId,
      module: item.module,
      observationId: item.id,
      operator: operator.value || String(activeBundle.value.汇编人员 || '负责人'),
    })
    if (!result.ok) {
      failed += 1
      notes.push(`#${item.id}：${result.message}`)
    }
  }
  checkedKeys.value = []
  refreshWorkbench()
  flash(
    failed
      ? `${chosen.length - failed} 条已选入；${failed} 条未成功（${notes.join('；')}）`
      : `已选入 ${chosen.length} 条观察，确认汇编后生效`,
    failed === 0,
  )
}

function unselect(linkId: number) {
  if (!activeBundle.value) return
  const result = unselectObservation({
    bundleId: Number(activeBundle.value.id),
    linkId,
    operator: operator.value || String(activeBundle.value.汇编人员 || '负责人'),
  })
  flash(result.message, result.ok)
  refreshWorkbench()
}

function openRemoval(linkId: number) {
  removalLinkId.value = linkId
  removalReason.value = ''
}

function cancelRemoval() {
  removalLinkId.value = null
  removalReason.value = ''
}

function submitRemoval() {
  if (removalLinkId.value === null) return
  const result = registerRemoval({
    linkId: removalLinkId.value,
    operator: operator.value || '负责人',
    reason: removalReason.value,
  })
  if (!result.ok) {
    flash(result.message, false)
    return
  }
  removalLinkId.value = null
  removalReason.value = ''
  flash(result.message, true)
  refreshWorkbench()
}

function finishRemoval(linkId: number) {
  const result = completeRemoval({
    linkId,
    operator: operator.value || '负责人',
  })
  if (activeBundle.value) {
    flash(result.message, result.ok)
    refreshWorkbench()
  } else {
    tableMessage.value = result.message
    void reload()
  }
}

function confirmFromWorkbench() {
  if (!activeBundle.value) return
  const bundleId = Number(activeBundle.value.id)
  const result = confirmBundle(bundleId, operator.value || String(activeBundle.value.汇编人员 || '负责人'))
  flash(result.message, result.ok)
  void reload().then(() => {
    currentLinks.value = linksForBundle(bundleId)
    activeBundle.value = rows.value.find((row) => Number(row.id) === bundleId) ?? activeBundle.value
    if (searched.value) doSearch()
  })
}

onMounted(reload)
</script>
