import { defineStore } from 'pinia'
import { createAppKit } from '@reown/appkit'
import { BrowserProvider } from 'ethers'
import { EthersAdapter } from '@reown/appkit-adapter-ethers'
import {
  mainnet,
  bscTestnet,
  bsc,
  type AppKitNetwork,
  type ChainNamespace,
} from '@reown/appkit/networks'
import type { Wallet } from '@reown/appkit-wallet-button'
import { createAppKitWalletButton } from '@reown/appkit-wallet-button'
import { ref } from 'vue'
import type { ProviderType } from './providerType'
import { Eip155Provider } from './eip155Provider'

const SUPPORTED_NETWORKS: Record<number, AppKitNetwork> = {
  [mainnet.id]: mainnet,
  [bscTestnet.id]: bscTestnet,
}

export const useWalletStore = defineStore('wallet', () => {
  const isReadyConnect = ref(false)
  const account = ref<string | null>(null)
  const providerTypes: Record<string, ProviderType> = {}
  let currentChainNamespace: ChainNamespace = 'eip155'

  const metadata = {
    name: import.meta.env.VITE_REOWN_NAME || 'Website',
    description: import.meta.env.VITE_REOWN_DESCRIPTION || 'Website description',
    url: import.meta.env.VITE_REOWN_URL || 'http://localhost:5173',
    icons: [import.meta.env.VITE_REOWN_ICON || 'https://avatars.mywebsite.com/'],
  }

  const appKit = createAppKit({
    adapters: [new EthersAdapter()],
    networks: [mainnet, bsc, bscTestnet],
    metadata,
    projectId: import.meta.env.VITE_REOWN_PROJECTID,
    features: {
      analytics: true,
    },
  })

  appKit.subscribeAccount((newState) => {
    account.value = newState?.address?.toLowerCase() || null
  })

  appKit.subscribeProviders((providers) => {
    if (providers['eip155']) {
      providerTypes['eip155'] = new Eip155Provider(providers['eip155'])
    }
  })

  appKit.subscribeEvents((events) => {})
  appKit.subscribeNetwork((network) => {
    if (network.caipNetworkId?.includes('eip155')) {
      currentChainNamespace = 'eip155'
    }
  })

  const connector = createAppKitWalletButton()
  connector.subscribeIsReady(({ isReady }) => {
    isReadyConnect.value = isReady
  })

  async function sign(message: string) {
    return providerTypes[currentChainNamespace].signMessage(message)
  }

  function connect(wallet: Wallet) {
    return connector.connect(wallet)
  }

  function switchNetwork(networkId: number) {
    const network = SUPPORTED_NETWORKS[networkId]
    return appKit.switchNetwork(network)
  }

  function disconnect(): Promise<void> {
    return appKit.disconnect()
  }

  return { connect, sign, disconnect, account, switchNetwork }
})

export type { Wallet }
