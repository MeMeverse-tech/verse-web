import { defineStore } from 'pinia'
import { client } from '@/utils/client'
import { computed, ref, toRefs, watch } from 'vue'
import { useWalletStore } from '@/stores/wallet'

const STORE_TOKEN_KEY = 'token'

export interface User {
  readonly id: number
  readonly address: string
  readonly nickname: string
}

export const useLoginStore = defineStore('login', () => {
  const walletStore = useWalletStore()
  const { account } = toRefs(walletStore)
  let user: User | null = null

  const token = ref<string | null>(null)

  const isAuthenticated = computed(() => {
    return token.value !== null
  })

  // client.addInterceptor('response', 'login', (response: any) => {
  //   if (response.status === 401) {
  //     logout()
  //   }
  // })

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
        token = (await retrieveAuth(newAccount)).token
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
  async function retrieveAuth(address: string): Promise<{ token: string }> {
    const config = await client.get<{ loginMessage: string }>('/user/config', {
      requireToken: false,
    })
    const message = config.debug.loginMessage.replace('{{address}}', address)
    const signature = await walletStore.sign(message)
    const result = await client.post<{ user: User; token: string }>('/user/login', {
      requireToken: false,
      address: address,
      signature,
    })
    user = result.debug.user
    return { token: result.debug.token }
  }

  /**
   * 推出登陆
   */
  async function logout() {
    token.value = null
    client.clearToken()
    localStorage.removeItem(`${STORE_TOKEN_KEY}${user?.address}`)
  }

  function setUpToken(newToken: string) {
    console.log('setUpToken:', newToken)
    token.value = newToken
    client.setToken(newToken)
    localStorage.setItem(`${STORE_TOKEN_KEY}${account.value}`, newToken)
  }

  return { isAuthenticated }
})
