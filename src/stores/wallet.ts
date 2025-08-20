import { defineStore } from 'pinia'
import { createAppKit } from '@reown/appkit'
import { BrowserProvider, Contract } from 'ethers'
import { EthersAdapter } from '@reown/appkit-adapter-ethers'
import { mainnet, arbitrum } from '@reown/appkit/networks'
import type { Wallet } from '@reown/appkit-wallet-button'
import { createAppKitWalletButton } from '@reown/appkit-wallet-button'
import { ref } from 'vue'

export const useWalletStore = defineStore('wallet', () => {
  const projectId = import.meta.env.VITE_REOWN_PROJECTID
  const isReadyConnect = ref(false)
  const account = ref<string | null>(null)
  let walletProvider: any = null

  const metadata = {
    name: 'My Website',
    description: 'My Website description',
    url: 'http://localhost:5173', // url must match your domain & subdomain
    icons: ['https://avatars.mywebsite.com/'],
  }

  const appKit = createAppKit({
    adapters: [new EthersAdapter()],
    networks: [mainnet, arbitrum],
    metadata,
    projectId,
    features: {
      analytics: true,
    },
  })

  appKit.subscribeAccount((newState) => {
    account.value = newState?.address?.toLowerCase() || null
  })

  appKit.subscribeProviders((providers) => {
    walletProvider = providers['eip155']
  })

  const connector = createAppKitWalletButton()
  connector.subscribeIsReady(({ isReady }) => {
    isReadyConnect.value = isReady
  })

  async function sign(message: string) {
    const provider = new BrowserProvider(walletProvider)
    const signer = await provider.getSigner()
    const signature = await signer?.signMessage(message)
    return signature
  }

  async function callContract(abi: string, address: string, method: string, params: any[]) {
    const contract = new Contract(address, abi)
    const result = await contract[method](...params)
    return result
  }

  function connect(wallet: Wallet) {
    return connector.connect(wallet)
  }

  function disconnect(): Promise<void> {
    return appKit.disconnect()
  }

  return { isReadyConnect, connect, sign, disconnect, account }
})
