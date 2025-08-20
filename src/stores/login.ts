import { defineStore, storeToRefs } from 'pinia'
import { client, type ApiResponse } from '@/utils/client'
import { computed, ref, watch } from 'vue'
import { useWalletStore } from '@/stores/internal/wallet'
import type { Wallet } from '@reown/appkit-wallet-button'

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
    console.log('account', newAccount, oldAccount)
    // 删除旧的token
    if (oldAccount && newAccount) {
      // 切换了钱包地址
      logout()
    }
    if (newAccount) {
      // 推出上次登陆的用户
      let token = localStorage.getItem(`${STORE_TOKEN_KEY}${newAccount}`)
      if (!token) {
        token = (await retrieveAuth()).token
      }
      setUpToken(token)
    } else {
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
    const signature = await walletStore.sign(message)
    const result = await client.post<{ user: User; token: string }>('/user/login', {
      requireToken: false,
      address: account.value ?? '',
      signature,
    })
    return { token: result.debug.token }
  }

  async function login(wallet: Wallet) {
    walletStore.connect(wallet)
  }

  /**
   * 推出登陆
   */
  async function logout() {
    let address = account!.value
    walletStore.disconnect()
    token.value = null
    client.clearToken()
    localStorage.removeItem(`${STORE_TOKEN_KEY}${address}`)
  }

  function setUpToken(newToken: string) {
    token.value = newToken
    client.setToken(newToken)
    localStorage.setItem(`${STORE_TOKEN_KEY}${account.value}`, newToken)
  }

  return { isAuthenticated, login, logout }
})
