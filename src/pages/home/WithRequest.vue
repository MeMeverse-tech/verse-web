<template>
  <div class="page-container">这里面使用网络请求</div>
  <div class="flex gap-4">
    <button @click="callContract">调用合约</button>
    <button @click="switchNetwork(97)">切换BSC</button>
    <button @click="switchNetwork(1)">切换Main</button>
    <button @click="handleDisconnect">断开链接</button>
  </div>
</template>

<script setup lang="ts">
import { useWalletStore } from '@/stores/wallet'
import { client } from '@/utils/client'
import { onMounted, onUnmounted } from 'vue'
import type { ContractParams } from '@/stores/internal/providerType'
const walletStore = useWalletStore()

const { unmount, request } = client.bindComponent('index')

onMounted(async () => {
  const result = await request({
    url: '/meme/csky/hold',
    method: 'GET',
  })
  console.log('Index', result)
})

onUnmounted(() => {
  unmount()
})

const switchNetwork = async (chainId: number) => {
  await walletStore.switchNetwork(chainId)
}

const callContract = async () => {
  const params: ContractParams = {
    address: '0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512',
    methodName: 'add',
    args: ['101', '2'],
    abi: (await import('@/const/abi/Math.json')).abi,
  }
  const result = await walletStore.getProvider().callContract<BigInt>(params)
  if (result.hasError) {
    console.log(result.error)
  } else {
    console.log(result.data?.toString())
  }
}

const handleDisconnect = async () => {
  try {
    await walletStore.disconnect()
    console.log('钱包已断开连接')
  } catch (error) {
    console.error('断开连接失败:', error)
  }
}

// 首页逻辑
</script>
