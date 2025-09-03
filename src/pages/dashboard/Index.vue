<template>
  <div class="text-white">
    <h1>Dashboard Page</h1>
    <button @click="wallet.disconnect()">等处</button>
    <button @click="wallet.open()">登陆</button>
  </div>
</template>

<script setup lang="ts">
import { useWalletStore } from '@/stores/wallet'
import { client } from '@/utils/client'
import { onMounted, onUnmounted } from 'vue'

const { createReactiveRequest, unmount } = client.bindComponent()
const wallet = useWalletStore()

onMounted(() => {
  createReactiveRequest<{ total: number; left: number; url: string }>(
    {
      url: '/meme/ai?userInput=',
      requireToken: false,
    },
    (response) => {
      console.log(response)
    },
  )
})

onUnmounted(() => {
  unmount()
})
</script>

<style scoped></style>
