<script setup lang="ts">
import { client } from './utils/client'
</script>

<template>
  <Layout style="--el-color-primary: #fdc91a">
    <template #header>
      <Header />
    </template>

    <router-view />

    <template #footer>
      <Footer />
    </template>
  </Layout>
</template>
