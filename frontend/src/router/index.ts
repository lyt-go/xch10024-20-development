import { createRouter, createWebHistory } from 'vue-router'

import Overview from '@/views/Overview.vue'
import WorkbenchView from '@/views/WorkbenchView.vue'
import BundleView from '@/views/BundleView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'overview', component: Overview },
    // 行程汇编有专属的未汇编筛选、选入冲突与撤下留痕工作台，需在通用模块路由之前匹配。
    { path: '/bundle', name: 'bundle-workbench', component: BundleView },
    { path: '/:moduleKey', name: 'module', component: WorkbenchView, props: true },
  ],
})

export default router
