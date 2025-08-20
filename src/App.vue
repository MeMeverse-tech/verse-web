<script setup lang="ts">
import BaseLayout from '@/components/Layout.vue'
</script>

<template>
  <BaseLayout>
    <template #header>
      <nav class="flex gap-4">
        <router-link to="/">首页</router-link>
        <router-link to="/products">产品</router-link>
        <router-link to="/about">关于</router-link>
      </nav>
    </template>

    <router-view />

    <template #footer>
      <div class="copyright">© 2024 My App</div>
    </template>
  </BaseLayout>
</template>
