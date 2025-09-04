<template>
  <div class="banner-section">
    <Swiper
    	containerClass="swiper-banner"
      :height="203"
      :autoplay-options="{ delay: 5000 }"
      :navigation="false"
      :pagination-options="{ 
      	slot: false, 
      	el: '.swiper-ct-pagination', 
      	clickable: true
      }"
      :pagination="true"
      :loop="true"
      :spaceBetween="10"
      :slidesPerView="1"
      @slide-change="handleSlideChange"
      :slides="bannerList"
    >      
    </Swiper>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue';
import { SwiperSlide } from 'swiper/vue';
import  bannerUrl from '@/assets/images/banner.png';

// 轮播数据
const bannerList = ref([
  { image: bannerUrl, title: '轮播图1', link: "https://www.baidu.com" },
  { image: bannerUrl, title: '轮播图2', link: 'https://www.baidu.com'},
  { image: bannerUrl, title: '轮播图3', link: 'https://www.baidu.com' },
  { image: bannerUrl, title: '轮播图3', link: 'https://www.baidu.com' }
]);

// 监听轮播切换
const handleSlideChange = (index: number) => {
  console.log('当前轮播索引：', index);
};
</script>

<style scoped lang="scss">
.banner-section{
	width: 1216px;
}
.swiper-banner :deep(.swiper){
	border-radius: 32px;
  .swiper-slide {
    border-radius: 32px;
    border: double 1px transparent;
    background-image: linear-gradient(#000000, #000000), linear-gradient(45deg, #FCC819, #FF62EF);
    background-origin: border-box;
    background-clip: padding-box, border-box;
    padding: 4px;
  }
}
</style>
