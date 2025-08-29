import type { App } from 'vue'
import type { Pinia } from 'pinia'
import { useLoginStore } from '@/stores/session'
import { useWalletStore } from '@/stores/wallet'

export const autoSwitch = {
  install: (app: App, { pinia }: { pinia: Pinia }) => {
    const loginStore = useLoginStore(pinia)
    const walletStore = useWalletStore(pinia)
    loginStore.onLoginSuccess(() => {
      const chainId = import.meta.env.VITE_DEFAULT_WALLET_CHAIN
      console.log('chainId', chainId)
      walletStore.switchNetwork(chainId)
    })
  },
}
