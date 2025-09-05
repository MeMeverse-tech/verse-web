import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/pages/Index.vue'),
    },
    // Meme 相关路由
    {
      path: '/meme',
      name: 'Meme',
      component: () => import('@/pages/meme/Index.vue'),
      children: [
        {
          path: 'create',
          name: 'MemeCreate',
          component: () => import('@/pages/meme/Create.vue'),
        },
        {
          path: ':id',
          name: 'MemeDetail',
          component: () => import('@/pages/meme/Detail.vue'),
          props: (route) => ({ id: Number(route.params.id) }),
        },
      ],
    },
    {
      path: '/voting',
      name: 'Voting',
      component: () => import('@/pages/voting/Index.vue'),
    },
    {
      path: '/ranking',
      name: 'Ranking',
      component: () => import('@/pages/ranking/Index.vue'),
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
      meta: { requiresAuth: false },
    },
  ],
})

export default router
