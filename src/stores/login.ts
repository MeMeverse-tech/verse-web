import { defineStore, storeToRefs } from 'pinia'
import { client, type ApiResponse } from '@/utils/client'
import { computed, ref, watch } from 'vue'
import { useWalletStore, type Wallet } from '@/stores/wallet'

const STORE_TOKEN_KEY = 'token'

enum TOKEN_CODE {
  EXPIRE = 35002,
  INVALID = 35001,
}

export interface User {
  readonly id: number
  readonly address: string
  readonly nickname: string
}

export interface Session {
  readonly user: User
  readonly token: string
}
export interface ChainInfo {
  readonly tokenAddress: string
  readonly chainName: string
  readonly chainIcon: string
  readonly tokenSymbol: string
  readonly chainId: number
  readonly explorerUrl: string
  readonly tokenName: string
  readonly rpcUrl: string
}

export const useLoginStore = defineStore('login', () => {
  const walletStore = useWalletStore()
  const { account } = storeToRefs(walletStore)
  const currentSession = ref<Session | null>(null)

  const loginSuccessCallbacks: Array<() => void> = []

  // 优化后的计算属性
  const isAuthenticated = computed(() => !!currentSession.value?.token)
  const user = computed(() => currentSession.value?.user)

  client.addInterceptor('response', 'login', async (response: any) => {
    const apiResponse = response.data as ApiResponse
    if ([TOKEN_CODE.EXPIRE, TOKEN_CODE.INVALID, 500, 401, 403].includes(apiResponse.code)) {
      console.warn('认证异常:', apiResponse.message || 'Token无效或已过期')
      await logout()
      return Promise.reject(response)
    } else {
      return response
    }
  })

  watch(account, async (newAccount, oldAccount) => {
    console.log('账户变更', { 旧地址: oldAccount, 新地址: newAccount })
    // 统一处理注销逻辑
    const shouldLogout = !!oldAccount || !newAccount
    if (shouldLogout) {
      logout()
      return
    }
    try {
      let token = tokenManager.get(newAccount)
      if (token) {
        setUpToken(token)
        currentSession.value = await getUser(token)
      } else {
        const session = await retrieveAuth()
        currentSession.value = session
        setUpToken(session.token)
      }
    } catch (error) {
      logout()
      throw error
    }
  })

  /**
   * 重新获取登陆信息
   * @param address 钱包地址
   * @returns {token:string}
   */
  // 移除冗余 try-catch
  async function retrieveAuth(): Promise<Session> {
    const config = await client.get<{ signMessage: string; chains: ChainInfo[] }>('/config/sys', {
      requireToken: false,
    })
    const message = config.data.signMessage.replace('{{address}}', account.value ?? '')
    const signature = await walletStore.getProvider().signMessage(message)
    const result = await client.post<Session>('/user/login', {
      requireToken: false,
      address: account.value ?? '',
      signature,
      inviteCode: '7z9mhhtu',
    })
    return result.data
  }

  function onLoginSuccess(callback: () => void) {
    loginSuccessCallbacks.push(callback)
    // 返回一个取消订阅的函数
    return () => {
      const index = loginSuccessCallbacks.indexOf(callback)
      if (index > -1) {
        loginSuccessCallbacks.splice(index, 1)
      }
    }
  }

  /**
   * 获取用户信息
   * @param token 登陆token
   * @returns User
   */
  async function getUser(token: string): Promise<Session> {
    const result = await client.post<User>('/user/info')
    return { user: result.data, token }
  }

  /**
   * 推出登陆
   */
  async function logout() {
    tokenManager.clear()
    await walletStore.disconnect()
    currentSession.value = null
  }

  function setUpToken(newToken: string) {
    tokenManager.set(newToken)
    loginSuccessCallbacks.forEach((callback) => callback())
  }

  // Token 管理模块
  const tokenManager = {
    getKey: (address?: string) => `${STORE_TOKEN_KEY}${address || account.value}`,

    get: (address?: string) => {
      const key = tokenManager.getKey(address)
      return localStorage.getItem(key)
    },

    set: (value: string, address?: string) => {
      const key = tokenManager.getKey(address)
      localStorage.setItem(key, value)
      client.setToken(value)
    },
    clear: () => {
      localStorage.removeItem(`${STORE_TOKEN_KEY}${account.value}`)
      if (currentSession.value?.user.address) {
        localStorage.removeItem(`${STORE_TOKEN_KEY}${currentSession.value?.user.address}`)
      }
      client.clearToken()
    },
  }
  return { isAuthenticated, onLoginSuccess, session: currentSession }
})
