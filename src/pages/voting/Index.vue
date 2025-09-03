<template>
  <div class="voting-container">
    <div class="voting-hd">
      <div class="voting-title">
        <h2>Vote for Hottest meme</h2>
        <router-link class="meme-create-btn" :to="{ name: 'MemeCreate' }">
          <img src="@/assets/images/meme-create-btn.png"/>
        </router-link>
      </div>
      <SwiperTopMeme/>
    </div>
    <div class="voting-bd">
      <RankingTopMeme/>
      <MemeList
        :dataList="dataList"
        :loading="loading"
        :show-filters="true"
        :show-pagination="true"
        @refresh="fetchData"
      >
      </MemeList>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Meme } from '@/const/model/meme'
import { client } from '@/utils/client'
import { ref, onMounted, onUnmounted, shallowReactive, watch } from 'vue'
import SwiperTopMeme from './views/SwiperTopMeme.vue';
import RankingTopMeme from './views/RankingTopMeme.vue';
import MemeList from './views/MemeList.vue';

import Dropdown from '@/components/ui/Dropdown.vue'

const sortOptions = [
  { label: 'Hot', value: 1 },
  { label: 'Newest', value: 2 },
]

const params = shallowReactive({
  search: '',
  tag: '',
  // 是否交易 0-否交易 1-交易中
  tradeFlag: 0,
  // 排序 1-投票数 2-按创建时间 3-我创建的
  sortBy: 1,
  page: 1,
  limit: 10,
})


const loading = ref(false);
const dataList = ref([]);

const fetchData = async () => {
  loading.value = true;

  const res = await client.get<Meme[]>('/meme/list', {
    params: params,
    requireToken: false,
  })

  if (res.code == 200) {
    dataList.value = res.data?.list;
  }

  loading.value = false;
  console.log('Data fetched:', dataList.value);
}

// 监听排序变化，重新获取数据
watch([() => params.sortBy, () => params.search], (newValue, oldValue) => {
  if (newValue !== oldValue) {
    fetchData()
  }
})

onMounted(() => {
  fetchData()
})
</script>

<style scoped lang="scss">
.voting-container {
  width: 1216px;
  margin: 0 auto;
}
.voting-hd {
  height: 390px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 33px;
  h2 {
    width: 392px;
    height: 143px;
    background: url('@/assets/images/meme-title.png') no-repeat center center;
    background-size: 100% 100%;
    position: relative;
    margin-left: 25px;
    &:after {
      content: '';
      display: block;
      position: absolute;
      height: 186px;
      width: 265px;
      right: -80px;
      top: -8px;
      background: url('@/assets/images/meme-ufo.png') no-repeat center center;
      background-size: 100% 100%;
    }
  }
  .meme-create-btn {
    display: block;
    width: 474px;
    height: 88px;
    img {
      width: 100%;
      height: 100%;
    }
  }
}

.voting-bd {
  display: flex;
  flex-direction: column;
  gap: 64px;
}
  
</style>
