<template>
  <div class="home-page-container">
    <TopTitle/>
    <Banner/>
    <div class="voting-section">
      <h2>Vote & Boost</h2>
      <MemeList :show-filters="false" :show-pagination="false" :page-size="9"/>
    </div>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useSessionStore } from '@/stores/session'

import TopTitle from '@/pages/home/TopTitle.vue'
import Banner from '@/pages/home/Banner.vue'
import MemeList from '@/pages/voting/views/MemeList.vue';

const loginStore = useSessionStore()
const { current } = storeToRefs(loginStore)

// 首页逻辑
</script>
<style scoped lang="scss">
.home-page-container {
  width: 1216px;
  margin: 0 auto;
}
.voting-section {
  margin-top: 40px;
  h2 {
    font-family: 'Inter', sans-serif;
    font-weight: 900;
    font-size: 32px;
    line-height: 40px;
    color: #fff;
    margin-bottom: 24px;
  }
}
</style>
