import { defineStore, storeToRefs } from 'pinia'
import { client, type ApiResponse } from '@/utils/client'
import { computed, ref, watch } from 'vue'
import { useWalletStore, type Wallet } from '@/stores/internal/wallet'

const STORE_TOKEN_KEY = 'token'

export interface User {
  readonly id: number
  readonly address: string
  readonly nickname: string
}

export const useLoginStore = defineStore('login', () => {
  const walletStore = useWalletStore()
  const { account } = storeToRefs(walletStore)
  const token = ref<string | null>(null)

  // 私有
  const accountTokenKey = computed(() => {
    return `${STORE_TOKEN_KEY}${account.value}`
  })

  const isAuthenticated = computed(() => {
    return token.value !== null
  })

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
    const storageKey = accountTokenKey.value
    // 统一处理注销逻辑
    const shouldLogout = !!oldAccount || !newAccount
    if (shouldLogout) {
      logout()
      return
    }
    try {
      let token = localStorage.getItem(storageKey)
      token = token || (await retrieveAuth()).token
      setUpToken(token)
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
  async function retrieveAuth(): Promise<{ token: string }> {
    const config = await client.get<{ loginMessage: string }>('/user/config', {
      requireToken: false,
    })
    const message = config.debug.loginMessage.replace('{{address}}', account.value ?? '')
    try {
      const signature = await walletStore.sign(message)
      const result = await client.post<{ user: User; token: string }>('/user/login', {
        requireToken: false,
        address: account.value ?? '',
        signature,
      })
      return { token: result.debug.token }
    } catch (e) {
      throw e
    }
  }

  async function login(wallet: Wallet) {
    walletStore.connect(wallet).catch((e) => {
      console.log(e)
    })
  }

  /**
   * 推出登陆
   */
  async function logout() {
    localStorage.removeItem(accountTokenKey.value)
    walletStore.disconnect()
    token.value = null
    client.clearToken()
  }

  function setUpToken(newToken: string) {
    token.value = newToken
    client.setToken(newToken)
    localStorage.setItem(accountTokenKey.value, newToken)
  }

  return { isAuthenticated, login, logout }
})
