<script setup lang="ts">
import BaseLayout from '@/components/Layout.vue'
import Header from '@/components/Header.vue'
import { client } from './utils/client'
import { onMounted, onUnmounted } from 'vue'

const { request, unmount } = client.bindComponent('')

onMounted(() => {
  request({
    url: '/api/meme',
    method: 'GET',
  })
})

onUnmounted(() => {
  unmount()
})
</script>

<template>
  <BaseLayout>
    <template #header>
      <Header />
    </template>

    <router-view />

    <template #footer>
      <div class="copyright">© 2024 My App</div>
    </template>
  </BaseLayout>
</template>
