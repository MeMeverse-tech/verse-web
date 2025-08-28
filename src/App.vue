<script setup lang="ts">
import { client } from './utils/client'
</script>

<template>
  <Layout>
    <template #header>
      <Header />
    </template>

    <router-view />

    <template #footer>
      <div class="copyright">© 2024 My App</div>
    </template>
  </Layout>
</template>
