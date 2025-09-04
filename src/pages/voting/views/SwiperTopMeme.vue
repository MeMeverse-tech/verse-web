<template>
	<div class="swiper-meme">
    <Swiper
      containerClass="swiper-meme-container"
      :autoplay-options="{ delay: 6000 }"
      :navigation="true"
      :effect="'coverflow'"
      :grabCursor="true"
      :centeredSlides="true"
      :slidesPerView="3"
      :initial-slide="2"
      :navigation-options="{
        slot: false, 
        prevEl: '.swiper-ct-button-prev', 
        nextEl: '.swiper-ct-button-next'
      }"
      :coverflowEffect="{
        rotate: 0,
        stretch: 0,
        depth: 0,
        modifier: 1,
        slideShadows: true,
      }"
      :pagination="false"
      :loop="true"
      :spaceBetween="0"
      :slides="dataList"
    >      
    </Swiper>
  </div>
</template>
<script setup lang="ts">
import { ref , computed, onMounted } from 'vue';
import { useRouter } from "vue-router";
import { client, checkResult } from '@/utils/client';

const { createReactiveRequest, unmount } = client.bindComponent()

const router = useRouter();
const loading = ref(false);

interface SlideData {
  image: string;
  id: number | string;
  link: string;
  linkTarget: string;
}

// 轮播数据
const dataList = ref<SlideData[]>([]);

function getData() {
  loading.value = true;
  
  createReactiveRequest(
    {
      url: '/meme/top10',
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
      image: item.memeUrl,
      id: item.id,
      link: router.resolve(`/meme/detail/${item.id}`).href,
      linkTarget: '_self'
    };
    return parsedItem;
  });
}

onMounted(()=>{
  getData();
});

</script>
<style scoped lang="scss">
.swiper-meme {
  width: 496px;
  .swiper-meme-container {
    padding: 0 50px;
  }
  :deep(.swiper){
    border-radius: 16px;
    .swiper-slide {
      transform: scale(0.9);
      .slide-content {
        width: 132px;
        height: 132px;
        border-radius: 16px;
        overflow: hidden;
        transform: scale(0.83);
        transition: transform 0.3s ease;
      }
      &.swiper-slide-active .slide-content {
        transform: scale(1); 
      }
    }
  }
  --swiper-navigation-sides-offset: -10px;
  :deep(.swiper-ct-button-prev) {
    background: url('@/assets/images/swiper-prev-icon.svg') no-repeat center center;
    background-size: 20px 20px;
    &:after{
      display: none;
    }
  }
  :deep(.swiper-ct-button-next) {
    background: url('@/assets/images/swiper-next-icon.svg') no-repeat center center;
    background-size: 20px 20px;
    &:after{
      display: none;
    }
  }
}
</style>