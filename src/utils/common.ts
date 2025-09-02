import type { ContractParams } from '@/stores/internal/providerType'
import { useSessionStore } from '@/stores/session'
import { useWalletStore } from '@/stores/wallet'

export function isLogin(): boolean {
  const session = useSessionStore()
  return !!session.current?.user
}

/**
 * 检查是否需要显示链接钱包（登陆）
 * @returns 是否需要登录 false 不需要， true需要
 */
export function showLoginIfNeed(): boolean {
  if (!isLogin()) {
    const wallet = useWalletStore()
    wallet.open()
    return true
  }
  return false
}

export function sendContract<T>(params: ContractParams) {
  const wallet = useWalletStore()
  const provider = wallet.getProvider()
  return provider.callContract<T>(params)
}
