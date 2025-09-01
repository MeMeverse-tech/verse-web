import { defineStore } from 'pinia'
import { createAppKit } from '@reown/appkit'
import { EthersAdapter } from '@reown/appkit-adapter-ethers'
import {
  mainnet,
  bscTestnet,
  bsc,
  type AppKitNetwork,
  type ChainNamespace,
  defineChain,
} from '@reown/appkit/networks'
import type { Wallet } from '@reown/appkit-wallet-button'
import { createAppKitWalletButton } from '@reown/appkit-wallet-button'
import { ref } from 'vue'
import type { ProviderType } from './internal/providerType'
import { Eip155Provider } from './internal/eip155Provider'
import { SolanaProvider } from './internal/solanaProvider'

const SUPPORTED_NETWORKS: Record<number, AppKitNetwork> = {
  [mainnet.id]: mainnet,
  [bscTestnet.id]: bscTestnet,
}

interface CurrentNetworkInfo {
  readonly chainNamespace: ChainNamespace
  readonly networkId: number
  readonly symbol: string
  readonly name: string
}

export const useWalletStore = defineStore('wallet', () => {
  const isReadyConnect = ref(false)
  const account = ref<string | null>(null)
  const providerTypes: Record<string, ProviderType> = {}
  let currentChainNamespace: ChainNamespace = 'eip155'
  let currentNetwork: AppKitNetwork = mainnet

  const metadata = {
    name: import.meta.env.VITE_REOWN_NAME || 'Website',
    description: import.meta.env.VITE_REOWN_DESCRIPTION || 'Website description',
    url: import.meta.env.VITE_REOWN_URL || 'http://localhost:5173',
    icons: [import.meta.env.VITE_REOWN_ICON || 'https://avatars.mywebsite.com/'],
  }

  const local = defineChain({
    id: 1337,
    caipNetworkId: 'eip155:1337',
    chainNamespace: 'eip155',
    name: 'Local Network',
    nativeCurrency: {
      decimals: 18,
      name: 'Ether',
      symbol: 'ETH',
    },
    rpcUrls: {
      default: {
        http: ['127.0.0.1:8545'],
      },
    },
  })

  const appKit = createAppKit({
    adapters: [new EthersAdapter()],
    networks: [mainnet, bsc, bscTestnet],
    metadata,
    projectId: import.meta.env.VITE_REOWN_PROJECTID,
    features: {
      analytics: true,
      legalCheckbox: false,
      connectMethodsOrder: ['wallet'],
      allWallets: false,
      swaps: false,
      onramp: false,
    },
    enableWalletGuide: false,
    themeVariables: {
      '--w3m-border-radius-master': '4px',
    },
  })

  appKit.subscribeConnections((connections) => {
    console.log('connections', connections)
  })

  appKit.subscribeEvents((events) => {
    console.log('events', events.data.event)
  })

  appKit.subscribeAccount((newState) => {
    account.value = newState?.address?.toLowerCase() || null
  })

  appKit.subscribeCaipNetworkChange((network) => {
    console.log('network', network)
  })

  appKit.subscribeProviders((providers) => {
    if (providers['eip155']) {
      providerTypes['eip155'] = new Eip155Provider(providers['eip155'])
    }
    if (providers['solana']) {
      providerTypes['solana'] = new SolanaProvider(providers['solana'] as any)
    }
  })

  appKit.subscribeEvents((events) => {})

  appKit.subscribeNetwork((network) => {
    const chainId = network.chainId
    if (network.caipNetworkId?.includes('eip155')) {
      currentChainNamespace = 'eip155'
    }
  })

  const connector = createAppKitWalletButton()
  connector.subscribeIsReady(({ isReady }) => {
    isReadyConnect.value = isReady
  })

  function connect(wallet: Wallet) {
    return connector.connect(wallet)
  }

  function switchNetwork(networkId: number) {
    const network = SUPPORTED_NETWORKS[networkId]
    if (network) {
      console.log(network?.nativeCurrency.symbol)
      return appKit.switchNetwork(network)
    }
  }

  function disconnect(): Promise<void> {
    return appKit.disconnect()
  }

  function getProvider(): ProviderType {
    return providerTypes[currentChainNamespace]!
  }

  function open() {
    appKit.open()
  }
  return { connect, disconnect, account, switchNetwork, getProvider, open }
})

export type { Wallet }
