<template>
  <slot :onVote="onVote" :isVoting="isVoting" :enable="enable"></slot>
</template>
<script setup lang="ts">
import { computed, ref } from 'vue'
import { sendContract, showLoginIfNeed } from '@/utils/common'
import { checkResult, client } from '@/utils/client'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'

// 假设这是您的Meme投票合约地址和ABI
const MEME_VOTE_CONTRACT_ADDRESS = '0x67F9c0C518D5f2Fe96cd5A2Eac16871FBA4FbD00' // TODO: 请替换为您的合约地址
const MEME_VOTE_CONTRACT_ABI = [
  // 一个简单的 vote 函数 ABI 示例
  'function memeVote(uint256 roundID,string memory name, string memory symbol, uint256 count, uint256 deadline, bytes memory botSignature)',
]

const props = defineProps<{
  memeId: number
}>()

const userStore = useUserStore()

const isVoting = ref(false)
const enable = computed(() => userStore.voteInfo.left > 0)

async function onVote() {
  if (!showLoginIfNeed()) {
    console.log('vote')
    isVoting.value = true
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // const params = {
    //   address: '',
    //   methodName: 'vote',
    //   args: [props.memeId],
    //   abi: MEME_VOTE_CONTRACT_ABI,
    // }
    // const result = sendContract<number>(params)
    // ElMessage.success('Vote success')

    isVoting.value = false
  }
}
</script>
