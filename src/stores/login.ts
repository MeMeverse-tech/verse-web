import { defineStore, storeToRefs } from 'pinia'
import { client, type ApiResponse } from '@/utils/client'
import { computed, ref, watch } from 'vue'
import { useWalletStore, type Wallet } from '@/stores/wallet'

const STORE_TOKEN_KEY = 'token'

export interface User {
  readonly id: number
  readonly address: string
  readonly nickname: string
}

export interface Session {
  readonly user: User
  readonly token: string
}

export const useLoginStore = defineStore('login', () => {
  const walletStore = useWalletStore()
  const { account } = storeToRefs(walletStore)
  // const token = ref<string | null>(null)
  const currentSession = ref<Session | null>(null)

  // 优化后的计算属性
  const isAuthenticated = computed(() => !!currentSession.value?.token)

  client.addInterceptor('response', 'login', (response: any) => {
    const apiResponse = response.data as ApiResponse
    if (apiResponse.code === 35002) {
      console.log('登陆过期')
      // 退出登陆
      logout()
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
      let token = tokenManager.get()
      if (token) {
        setUpToken(token)
        await getUser(token)
      } else {
        token = token || (await retrieveAuth()).token
        setUpToken(token)
      }
    } catch (error) {
      console.error('认证失败:', error)
      logout()
    }
  })

  /**
   * 重新获取登陆信息
   * @param address 钱包地址
   * @returns {token:string}
   */
  // 移除冗余 try-catch
  async function retrieveAuth(): Promise<{ token: string }> {
    const config = await client.get<{ loginMessage: string }>('/user/config', {
      requireToken: false,
    })

    const message = config.debug.loginMessage.replace('{{address}}', account.value ?? '')

    const signature = await walletStore.getProvider().signMessage(message)
    const result = await client.post<Session>('/user/login', {
      requireToken: false,
      address: account.value ?? '',
      signature,
    })
    currentSession.value = result.debug

    return { token: result.debug.token }
  }

  /**
   * 获取用户信息
   * @returns User
   */
  async function getUser(token: string): Promise<User | null> {
    if (currentSession.value) {
      return currentSession.value.user
    }
    try {
      const result = await client.post<User>('/user/token')
      currentSession.value = { user: result.debug, token: token }
      return result.debug
    } catch (e) {
      console.error('获取用户信息失败', e)
      return null
    }
  }

  /**
   * 推出登陆
   */
  async function logout() {
    tokenManager.clear()
    walletStore.disconnect()
    currentSession.value = null
  }

  function setUpToken(newToken: string) {
    tokenManager.set(newToken)
  }

  // 新增 token 管理模块
  const tokenManager = {
    get: () => localStorage.getItem(`${STORE_TOKEN_KEY}${account.value}`),
    set: (value: string) => {
      localStorage.setItem(`${STORE_TOKEN_KEY}${account.value}`, value)
      client.setToken(value)
    },
    clear: () => {
      localStorage.removeItem(`${STORE_TOKEN_KEY}${currentSession.value?.user.address}`)
      client.clearToken()
    },
  }

  return { isAuthenticated }
})
