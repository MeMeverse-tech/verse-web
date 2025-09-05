<script setup lang="ts">
import { client } from './utils/client'
</script>

<template>
  <Layout class="app">
    <template #header>
      <Header />
    </template>

    <router-view />

    <template #footer>
      <Footer />
    </template>
  </Layout>
</template>

<style lang="scss" scoped>
.app {
  --el-color-primary: #fcc819;
  --el-mask-color: rgba(255, 255, 255, 0.6);
}
</style>
