import type { App } from 'vue'
import type { Router } from 'vue-router'
import type { Pinia } from 'pinia'
import { useLoginStore } from '@/stores/login'
import { useWalletStore } from '@/stores/wallet'

export const auth = {
  install: (app: App, { router, pinia }: { router: Router; pinia: Pinia }) => {
    const loginStore = useLoginStore(pinia)
    const walletStore = useWalletStore(pinia)

    router.beforeEach((to) => {
      const isAuthenticated = loginStore.isAuthenticated
      // 检查路由是否需要认证
      if (to.meta.requiresAuth && !isAuthenticated) {
        // 如果未认证，打开钱包连接模态框
        walletStore.open()
        return false
      }
    })
  },
}
