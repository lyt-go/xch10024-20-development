import { SEED_ROWS } from './seed'
import { SEED_BUNDLE_LINKS } from './seed-bundle'
import type { BundleLink, EntryRow } from './types'

// 本地持久化：数据放在 localStorage 里，刷新、关掉再打开都还在。
const STORAGE_KEY = 'field-notebook:entries'
const BUNDLE_LINKS_KEY = 'field-notebook:bundle-links'

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T
}

function readStorage(): Record<string, EntryRow[]> {
  const fallback = clone(SEED_ROWS)
  if (typeof window === 'undefined' || !window.localStorage) {
    return fallback
  }
  const raw = window.localStorage.getItem(STORAGE_KEY)
  if (!raw) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fallback))
    return fallback
  }
  try {
    const parsed = JSON.parse(raw) as Record<string, EntryRow[]>
    return { ...fallback, ...parsed }
  } catch {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fallback))
    return fallback
  }
}

let cache: Record<string, EntryRow[]> | null = null

/**
 * 旧版本地数据可能缺少后加的字段（如点位别名）。这里做一次性补齐，
 * 保证已有 localStorage 的用户升级后，新列与新检索不会读到 undefined。
 */
const FIELD_DEFAULTS: Record<string, Record<string, string>> = {
  site: { 点位别名: '' },
  visit: { 点位别名: '', 区域名称: '' },
}

function migrate(rows: Record<string, EntryRow[]>): Record<string, EntryRow[]> {
  for (const [key, defaults] of Object.entries(FIELD_DEFAULTS)) {
    if (!Array.isArray(rows[key])) continue
    rows[key] = rows[key].map((row) => {
      let changed = false
      const next = { ...row }
      for (const [field, fallback] of Object.entries(defaults)) {
        if (next[field] === undefined) {
          next[field] = fallback
          changed = true
        }
      }
      return changed ? next : row
    })
  }
  return rows
}

export function allRows(): Record<string, EntryRow[]> {
  if (cache === null) {
    cache = migrate(readStorage())
  }
  return cache
}

export function listRows(key: string): EntryRow[] {
  return allRows()[key] ?? []
}

export function saveRows(key: string, rows: EntryRow[]): void {
  const next = { ...allRows(), [key]: rows }
  cache = next
  if (typeof window !== 'undefined' && window.localStorage) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  }
}

export function resetRows(key: string): EntryRow[] {
  const rows = clone(SEED_ROWS[key] ?? [])
  saveRows(key, rows)
  return rows
}

export function storageKey(): string {
  return STORAGE_KEY
}

// ===== 行程汇编选入关系（独立存储，不混入通用模块表） =====

function readLinks(): BundleLink[] {
  const fallback = clone(SEED_BUNDLE_LINKS)
  if (typeof window === 'undefined' || !window.localStorage) {
    return fallback
  }
  const raw = window.localStorage.getItem(BUNDLE_LINKS_KEY)
  if (!raw) {
    window.localStorage.setItem(BUNDLE_LINKS_KEY, JSON.stringify(fallback))
    return fallback
  }
  try {
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as BundleLink[]) : fallback
  } catch {
    window.localStorage.setItem(BUNDLE_LINKS_KEY, JSON.stringify(fallback))
    return fallback
  }
}

let linksCache: BundleLink[] | null = null

export function listBundleLinks(): BundleLink[] {
  if (linksCache === null) {
    linksCache = readLinks()
  }
  return linksCache
}

export function saveBundleLinks(links: BundleLink[]): void {
  linksCache = links
  if (typeof window !== 'undefined' && window.localStorage) {
    window.localStorage.setItem(BUNDLE_LINKS_KEY, JSON.stringify(links))
  }
}

export function resetBundleLinks(): BundleLink[] {
  const links = clone(SEED_BUNDLE_LINKS)
  saveBundleLinks(links)
  return links
}

export function bundleLinksStorageKey(): string {
  return BUNDLE_LINKS_KEY
}
