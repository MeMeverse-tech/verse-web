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
      meta: { requiresAuth: false },
    },
    {
      path: '/about',
      name: 'About',
      component: () => import('@/pages/About.vue'),
      meta: { requiresAuth: true },
    },
  ],
})

export default router
