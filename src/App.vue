<script setup lang="ts">
import BaseLayout from '@/components/Layout.vue'
import Header from '@/components/Header.vue'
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
