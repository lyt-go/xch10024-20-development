import { moduleMeta } from '@/data/modules'
import {
  listBundleLinks,
  listRows,
  saveBundleLinks,
  saveRows,
} from '@/data/local-store'
import type {
  ActionResult,
  BundleLink,
  EntryRow,
  UncompiledObservation,
  UncompiledQuery,
} from '@/data/types'
import * as bundleDomain from '@/domain/bundle'

export { bundleDomain }

function bundles(): EntryRow[] {
  return listRows(bundleDomain.MODULE)
}

function saveBundles(rows: EntryRow[]): void {
  saveRows(bundleDomain.MODULE, rows)
}

function rowsByModule(): Record<string, EntryRow[]> {
  return Object.fromEntries(
    bundleDomain.OBSERVATION_MODULES.map((key) => [key, listRows(key)]),
  )
}

/** 按点位别名 + 观察时段检索未汇编现场观察（北坡别名不会捞出南坡同名点）。 */
export function searchUncompiledObservations(
  bundleId: number,
  query: UncompiledQuery,
): UncompiledObservation[] {
  return bundleDomain.searchUncompiled(query, {
    links: listBundleLinks(),
    bundles: bundles(),
    rowsByModule: rowsByModule(),
    sites: listRows('site'),
    currentBundleId: bundleId,
  })
}

/** 勾选选入一条现场观察到指定行程；已被有效汇编占用或撤下未办完时会被拒绝。 */
export function selectObservation(params: {
  bundleId: number
  module: string
  observationId: number
  operator: string
}): ActionResult {
  const links = listBundleLinks()
  const result = bundleDomain.selectObservation(links, bundles(), rowsByModule(), params)
  if (result.ok) saveBundleLinks(links)
  return { ok: result.ok, message: result.message }
}

/** 退选本行程尚未生效的暂选观察。 */
export function unselectObservation(params: {
  bundleId: number
  linkId: number
  operator: string
}): ActionResult {
  const links = listBundleLinks()
  const result = bundleDomain.unselectObservation(links, bundles(), params)
  if (result.ok) saveBundleLinks(links)
  return { ok: result.ok, message: result.message }
}

/**
 * 确认行程汇编：先解决选入冲突（同观察已在别处生效的条目不计入本汇编），
 * 再把行程状态置为已确认。返回采用/冲突清单与给汇编员的提示。
 */
export function confirmBundle(bundleId: number, operator: string): ActionResult & {
  adopted: number
  conflicts: number
} {
  const meta = moduleMeta(bundleDomain.MODULE)
  const rows = bundles()
  const index = rows.findIndex((row) => Number(row.id) === bundleId)
  if (index < 0) {
    return { ok: false, message: `没有找到编号为 ${bundleId} 的${meta.entity}`, adopted: 0, conflicts: 0 }
  }
  const links = listBundleLinks()
  const outcome = bundleDomain.confirmBundleLinks(links, rows, { bundleId, operator })
  rows[index] = {
    ...rows[index],
    status: '已确认',
    pending: false,
    abnormal: false,
  }
  saveBundles(rows)
  saveBundleLinks(links)
  const conflictNote = outcome.conflicts.length
    ? `；${outcome.conflicts.length} 条因已被其他行程率先采用而冲突失效，未计入本汇编`
    : ''
  return {
    ok: true,
    adopted: outcome.adopted.length,
    conflicts: outcome.conflicts.length,
    message: `行程已确认，${outcome.adopted.length} 条现场观察在本汇编生效${conflictNote}`,
  }
}

/** 负责人登记撤下（第一步）：撤下事项进入办理中，观察期间仍不可选。 */
export function registerRemoval(params: {
  linkId: number
  operator: string
  reason: string
}): ActionResult {
  const links = listBundleLinks()
  const result = bundleDomain.registerRemoval(links, params)
  if (result.ok) saveBundleLinks(links)
  return { ok: result.ok, message: result.message }
}

/** 完成撤下（第二步）：观察回到未汇编池，撤下动作与原因完整留痕。 */
export function completeRemoval(params: {
  linkId: number
  operator: string
}): ActionResult {
  const links = listBundleLinks()
  const result = bundleDomain.completeRemoval(links, params)
  if (result.ok) saveBundleLinks(links)
  return { ok: result.ok, message: result.message }
}

/** 行程整体撤回：同步释放其下生效关系，避免现场观察被锁死。 */
export function withdrawBundle(bundleId: number, operator: string): ActionResult {
  const rows = bundles()
  const index = rows.findIndex((row) => Number(row.id) === bundleId)
  if (index < 0) {
    return { ok: false, message: `没有找到编号为 ${bundleId} 的行程汇编` }
  }
  const links = listBundleLinks()
  bundleDomain.releaseLinksForWithdrawnBundle(links, { bundleId, operator })
  rows[index] = { ...rows[index], status: '已撤回', pending: false, abnormal: true }
  saveBundles(rows)
  saveBundleLinks(links)
  return { ok: true, message: '行程已撤回，其下生效的现场观察已释放回未汇编池' }
}

/** 一份行程的选入清单（各状态都在，含事件留痕）。 */
export function linksForBundle(bundleId: number): BundleLink[] {
  return bundleDomain.linksOfBundle(listBundleLinks(), bundleId)
}

/** 全局撤下办理中事项：负责人重开页面即可看出还差「完成撤下」。 */
export function listPendingRemovals(): BundleLink[] {
  return bundleDomain.pendingRemovals(listBundleLinks())
}

/** 回查一条现场观察跨行程的完整流转：何时在哪份汇编采用、冲突、撤下与转移。 */
export function traceObservation(module: string, observationId: number): BundleLink[] {
  return bundleDomain.traceObservation(listBundleLinks(), module, observationId)
}
