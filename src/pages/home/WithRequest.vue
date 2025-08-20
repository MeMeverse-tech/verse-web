<template>
  <div class="page-container">这里面使用网络请求</div>
  <button @click="handleDisconnect">断开链接</button>
</template>

<script setup lang="ts">
import { useLoginStore } from '@/stores/login'
import { useWalletStore } from '@/stores/internal/wallet'
import { client } from '@/utils/client'
import { onMounted, onUnmounted, ref } from 'vue'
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

const handleDisconnect = async () => {
  try {
    loginStore.logout()
    await walletStore.disconnect()
    console.log('钱包已断开连接')
  } catch (error) {
    console.error('断开连接失败:', error)
  }
}

// 首页逻辑
</script>
