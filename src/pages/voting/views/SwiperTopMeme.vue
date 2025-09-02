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
      :slides="bannerList"
    >      
    </Swiper>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
// 轮播数据
const bannerList = ref([
  { image: 'https://image.coresky.com/project/1743465600/5a64d4072cbf4c02bdab145db3604d9f.jpg', title: '轮播图1'},
  { image: 'https://image.coresky.com/project/1741824000/f909092fae964d3fab5f38a2dcaa05ed.png', title: '轮播图2'},
  { image: 'https://image.coresky.com/project/1742342400/b5456f7eb0c24c7d80ac6c7ae60b329c.jpeg', title: '轮播图3'},
  { image: 'https://image.coresky.com/project/1742342400/b5456f7eb0c24c7d80ac6c7ae60b329c.jpeg', title: '轮播图4'},
  { image: 'https://image.coresky.com/project/1743033600/374010ef878046cbbd140ddc063afbf0.jpg', title: '轮播图2'},
]);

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