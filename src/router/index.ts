import { createRouter, createWebHistory } from 'vue-router'
import { useLoginStore } from '@/stores/login'
import { useWalletStore } from '@/stores/wallet'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: () => import('@/pages/Index.vue'),
    },
    {
      path: '/products',
      name: 'Products',
      component: () => import('@/pages/Product.vue'),
      meta: { requiresAuth: false }, // 标记这个路由需要认证
    },
    {
      path: '/about',
      name: 'About',
      component: () => import('@/pages/About.vue'),
      meta: { requiresAuth: true }, // 标记这个路由需要认证
    },
  ],
})

router.beforeEach((to, from, next) => {
  // 确保 Pinia store 已经初始化
  const loginStore = useLoginStore()
  const walletStore = useWalletStore()

  const isAuthenticated = loginStore.isAuthenticated

  // 检查路由是否需要认证
  if (to.meta.requiresAuth && !isAuthenticated) {
    // 如果未认证，打开钱包连接模态框
    walletStore.open()
    // 阻止导航
    return false
  } else {
    // 如果已认证或路由不需要认证，则继续
    next()
  }
})

export default router
