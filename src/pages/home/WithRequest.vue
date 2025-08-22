<template>
  <div class="page-container">这里面使用网络请求</div>
  <button @click="callContract">调用合约</button>
  <button @click="handleDisconnect">断开链接</button>
</template>

<script setup lang="ts">
import { useLoginStore } from '@/stores/login'
import { useWalletStore } from '@/stores/internal/wallet'
import { client } from '@/utils/client'
import { onMounted, onUnmounted, ref } from 'vue'
import type { ContractParams } from '@/stores/internal/providerType'
const walletStore = useWalletStore()

const loginStore = useLoginStore()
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

const callContract = async () => {
  const params: ContractParams = {
    address: '0x5FC8d32690cc91D4c39d9d3abcBD16989F875707',
    methodName: 'add',
    args: ['10', '2'],
    abi: (await import('@/const/abi/Math.json')).abi,
  }
  try {
    const result = await walletStore.getProvider().callContract(params)
    console.log(result)
  } catch (error: any) {
    console.log(error.reason)
  }
}

const handleDisconnect = async () => {
  try {
    loginStore.logout()
    console.log('钱包已断开连接')
  } catch (error) {
    console.error('断开连接失败:', error)
  }
}

// 首页逻辑
</script>
