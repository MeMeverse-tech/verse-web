import type { App } from 'vue'
import type { Pinia } from 'pinia'
import { useLoginStore } from '@/stores/login'
import { useWalletStore } from '@/stores/wallet'

export const autoSwitch = {
  install: (app: App, { pinia }: { pinia: Pinia }) => {
    const loginStore = useLoginStore(pinia)
    const walletStore = useWalletStore(pinia)
    loginStore.onLoginSuccess(() => {
      walletStore.switchNetwork(97)
    })
  },
}
