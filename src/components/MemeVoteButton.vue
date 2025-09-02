<template>
  <slot :onVote="onVote" :isVoting="isVoting"></slot>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { sendContract, showLoginIfNeed } from '@/utils/common'
import { checkResult, client } from '@/utils/client'
import { ElMessage } from 'element-plus'

// 假设这是您的Meme投票合约地址和ABI
const MEME_VOTE_CONTRACT_ADDRESS = '0x...' // TODO: 请替换为您的合约地址
const MEME_VOTE_CONTRACT_ABI = [
  // 一个简单的 vote 函数 ABI 示例
  'function vote(uint256 memeId)',
]

const props = defineProps<{
  memeId: number
}>()

const isVoting = ref(false)

async function onVote() {
  if (!showLoginIfNeed()) {
    const res = await client.get<{ total: number; left: number }>('/meme/vote/num')
    if (checkResult(res)) {
      if (res.data.left > 0) {
        isVoting.value = true
        const params = {
          address: '',
          methodName: 'vote',
          args: [props.memeId],
          abi: MEME_VOTE_CONTRACT_ABI,
        }
        const result = sendContract<number>(params)
        ElMessage.success('Vote success')
      } else {
        ElMessage.error('Vote max error')
      }
    } else {
      ElMessage.error(res.message)
    }
  }
}
</script>
