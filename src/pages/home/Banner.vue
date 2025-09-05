<template>
  <div class="banner-section" v-if="dataList.length > 0">
    <Swiper
      containerClass="swiper-banner"
      :height="203"
      :autoplay-options="{ delay: 5000 }"
      :navigation="false"
      :pagination-options="{
        slot: false,
        el: '.swiper-ct-pagination',
        clickable: true,
      }"
      :pagination="true"
      :loop="true"
      :spaceBetween="10"
      :slidesPerView="1"
      @slide-change="handleSlideChange"
      :slides="dataList"
    >      
    </Swiper>
  </div>
</template>
<script setup lang="ts">
import { ref, onMounted } from 'vue';
import  bannerUrl from '@/assets/images/banner.png';
import { client, checkResult } from '@/utils/client';

const { createReactiveRequest } = client.bindComponent()

// 轮播数据
const dataList = ref<SlideData[]>([])
const loading = ref(false);

interface SlideData {
  image: string
  id: number | string
  link: string
  linkTarget: string
}

// 监听轮播切换
const handleSlideChange = (index: number) => {
  console.log('当前轮播索引：', index);
};

function getData() {
  loading.value = true;
  
  createReactiveRequest(
    {
      url: '/config/slide',
      method: 'GET',
      requireToken: false,
    },
    (response) => {
      if (checkResult(response)) {
        dataList.value = parseData(response.data);
      }
      loading.value = false;
    }
  )
}


function parseData(arr: any[]): SlideData[] {
  return arr.map((item: any) => {
    const parsedItem = {
      image: item.picture,
      id: item.id,
      link: item.url,
      linkTarget: '_self',
    }
    return parsedItem;
  })
}

onMounted(()=>{
  getData();
});

</script>

<style scoped lang="scss">
.banner-section {
  width: 1216px;
  padding-bottom: 24px;
}
.swiper-banner {
  border-radius: 32px;
  height: 203px;
  border: double 1px transparent;
  background-image: linear-gradient(#000000, #000000), linear-gradient(45deg, #fcc819, #ff62ef);
  background-origin: border-box;
  background-clip: padding-box, border-box;
  :deep(.swiper) {
    border: 4px solid #000;
    border-radius: 32px;
    .slide-content {
      height: 193px;
    }
    .slide-image {
      border-radius: 32px;
    }
  }
}
</style>
