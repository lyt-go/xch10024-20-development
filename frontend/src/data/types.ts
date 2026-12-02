/** 工作台的记录、分页结果与操作回执。 */

export type EntryRow = {
  id: number
  status: string
  pending: boolean
  abnormal: boolean
  [field: string]: string | number | boolean
}

export type ModuleMeta = {
  key: string
  name: string
  entity: string
  desc: string
  fields: string[]
  statuses: string[]
  actions: string[]
  actionTargets: Record<string, string>
  hold?: { action: string; source: string; match_field: string; source_status: string; message: string } | null
  metrics: string[]
}

export type PageResult = {
  items: EntryRow[]
  total: number
  page: number
  size: number
}

export type ActionResult = {
  ok: boolean
  message: string
}

export type OverviewResult = {
  cards: { label: string; value: number }[]
  modules: { name: string; created: number; pending: number; abnormal: number }[]
}

/** 行程汇编与现场观察之间的选入关系状态。 */
export const BUNDLE_LINK_STATUSES = [
  '暂选',
  '已采用',
  '冲突失效',
  '撤下办理中',
  '已撤下',
] as const

export type BundleLinkStatus = (typeof BUNDLE_LINK_STATUSES)[number]

/** 选入关系上的留痕事件：采用、冲突、撤下登记、撤下完成、转移。 */
export type BundleLinkEvent = {
  at: string
  action: string
  operator: string
  detail: string
}

/**
 * 一条现场观察与一份行程汇编之间的关联记录。
 * 同一条观察在任意时刻最多存在一条「已采用」关系；撤下完成后旧关系保留为「已撤下」，
 * 观察重新回到未汇编池，可被新的行程再次选入并留下转移依据。
 */
export type BundleLink = {
  id: number
  observationModule: string
  observationId: number
  bundleId: number
  status: BundleLinkStatus
  /** 选入时观察的来源快照（点位名称、别名、区域、时刻），用于旧行程回查实际来源。 */
  observationSnapshot: {
    点位名称: string
    点位别名: string
    区域名称: string
    观察时刻: string
    观察人员: string
  }
  /** 与其他行程发生选入冲突时，记录对方汇编与关系编号，说明为何在本汇编中不生效。 */
  conflictWith?: { bundleId: number; linkId: number }
  /** 撤下事项：负责人登记后处于办理中，必须再执行「完成撤下」观察才回到未汇编池。 */
  removalReason?: string
  removalOperator?: string
  removalOpenedAt?: string
  removalClosedAt?: string
  /** 从已撤下的旧行程转入本行程时，记录转出依据。 */
  transferredFrom?: {
    bundleId: number
    linkId: number
    removedAt: string
    reason: string
  }
  events: BundleLinkEvent[]
  createdAt: string
  updatedAt: string
}

/** 未汇编观察搜索条件：点位别名（可含点位名称）与观察时段。 */
export type UncompiledQuery = {
  alias: string
  start: string
  end: string
}

/** 搜索结果中每条观察的可汇编状态。 */
export type UncompiledStatus =
  | '可汇编'
  | '本行程暂选'
  | '多方暂选'
  | '其他行程暂选'
  | '已被有效汇编'
  | '撤下办理中'

export type UncompiledObservation = {
  module: string
  id: number
  点位名称: string
  点位别名: string
  区域名称: string
  观察时刻: string
  观察人员: string
  status: UncompiledStatus
  /** 关联到的选入关系编号（暂选/采用/撤下办理中时存在）。 */
  linkId?: number
  /** 关联的行程汇编编号与名称。 */
  bundleId?: number
  bundleName?: string
  hint: string
}
