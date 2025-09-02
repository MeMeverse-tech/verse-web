<template>
  <slot :onVote="onVote" :isVoting="isVoting"></slot>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { useSessionStore } from '@/stores/session'
import { useWalletStore } from '@/stores/wallet'
import { storeToRefs } from 'pinia'

// 假设这是您的Meme投票合约地址和ABI
const MEME_VOTE_CONTRACT_ADDRESS = '0x...' // TODO: 请替换为您的合约地址
const MEME_VOTE_CONTRACT_ABI = [
  // 一个简单的 vote 函数 ABI 示例
  'function vote(uint256 memeId)',
]

const props = defineProps<{
  memeId: number
}>()

const loginStore = useSessionStore()
const walletStore = useWalletStore()

const { current } = storeToRefs(loginStore)

const isVoting = ref(false)

async function onVote() {
  // 检查是否已认证
  if (!current.value?.user) {
    // 如果未认证，则打开钱包让用户连接
    walletStore.open()
    return
  }
  console.log('aa')
  // return

  // // 如果已认证，则执行合约调用
  // isVoting.value = true
  // try {
  //   const provider = await walletStore.getProvider()
  //   if (!provider) {
  //     throw new Error('获取 Provider 失败，请确保钱包已连接')
  //   }

  //   // 从 provider 获取签名者
  //   const result = await provider.callContract({
  //     address: '',
  //     methodName: 'vote',
  //     args: [props.memeId],
  //     abi: MEME_VOTE_CONTRACT_ABI,
  //   })

  //   if (result.hasError) {
  //   } else {
  //   }
  // } catch (error) {
  //   console.error('投票失败:', error)
  //   alert('投票失败，请查看控制台获取更多信息。')
  // } finally {
  //   isVoting.value = false
  // }
}
</script>
