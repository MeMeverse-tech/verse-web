import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: () => import('@/pages/Index.vue'),
    },
    {
      path: '/meme-create',
      name: 'MemeCreate',
      component: () => import('@/pages/meme-create/Index.vue'),
    },
    {
      path: '/voting',
      name: 'Voting',
      component: () => import('@/pages/voting/Index.vue'),
    },
    {
      path: '/launch',
      name: 'Launch',
      component: () => import('@/pages/launch/Index.vue'),
    },
    {
      path: '/dashboard',
      name: 'Dashboard',
      component: () => import('@/pages/dashboard/Index.vue'),
      meta: { requiresAuth: true },
    },
  ],
})

export default router
