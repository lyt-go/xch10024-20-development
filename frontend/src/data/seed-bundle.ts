import type { BundleLink } from './types'

// 行程汇编选入关系的初始数据：默认没有任何选入，现场观察都处于未汇编池。
// 周五北坡/南坡同名点、甲乙两份行程的选入冲突与撤下流程，都由 site/visit/bundle
// 的示例数据支撑，在页面上按业务动作逐步产生这里的关系与留痕。
export const SEED_BUNDLE_LINKS: BundleLink[] = []
