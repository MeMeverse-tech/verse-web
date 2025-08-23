<template>
  <div class="page-container">
    <h1>产品页</h1>
    <!-- 产品列表 -->
  </div>
</template>

<script setup lang="ts">
// 产品页逻辑
import { client } from '@/utils/client'
import { onMounted, onUnmounted } from 'vue'

const { unmount, request } = client.bindComponent('Product')

onMounted(async () => {
  console.log('Product mounted')
  const result = await request({
    url: '/meme/csky/hold',
    method: 'GET',
  })
  console.log('Product', result)
})

onUnmounted(() => {
  unmount()
})
</script>
