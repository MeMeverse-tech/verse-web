<template>
  <div class="swiper-container" :class="containerClass">
    <!-- 核心Swiper组件 -->
    <Swiper
      :modules="modules"
      :direction="direction"
      :loop="loop"
      :autoplay="autoplay ? autoplayOptions : false"
      :slides-per-view="slidesPerView"
      :space-between="spaceBetween"
      :navigation="navigation ? navigationOptions : false"
      :pagination="pagination ? paginationOptions : false"
      :scrollbar="scrollbar ? scrollbarOptions : false"
      :speed="speed"
      @swiper="handleSwiperInstance"
      @slide-change="handleSlideChange"
    >
      <!-- 插槽：轮播项内容 -->
      <template v-if="$slots.default">
        <slot/>
      </template>
      <template v-else-if="slides.length > 0">
        <SwiperSlide 
          v-for="(slide, index) in slides" 
          :key="index"
        >
          <div class="slide-content">
            <a v-if="slide.link" :href="slide.link">
              <img 
                :src="slide.image"
                :alt="slide.title || `Slide ${index + 1}`" 
                class="slide-image"
              />
            </a>
            <img 
              v-else
              :src="slide.image"
              :alt="slide.title || `Slide ${index + 1}`" 
              class="slide-image"
            />
          </div>
        </SwiperSlide>
      </template>

      <!-- 自定义分页器（如果启用） -->
      <template v-if="pagination && paginationOptions.slot" #pagination>
        <slot name="pagination" />
      </template>

      <!-- 自定义导航按钮（如果启用） -->
      <template v-if="navigation && navigationOptions.slot" #navigation>
        <slot name="navigation-prev" />
        <slot name="navigation-next" />
      </template>
    </Swiper>
    <div 
      class="swiper-ct-pagination" 
      v-if="pagination && !paginationOptions.slot && paginationOptions.el"
    />
    <div 
      class="swiper-button-prev swiper-ct-button-prev" 
      v-if="navigation && !navigationOptions.slot && navigationOptions.prevEl"
    />
    <div 
      class="swiper-button-next swiper-ct-button-next" 
      v-if="navigation && !navigationOptions.slot && navigationOptions.nextEl"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { Swiper, SwiperSlide } from 'swiper/vue';
import type { Swiper as SwiperInstance, SwiperOptions } from 'swiper';
// 导入需要的模块
import {
  Autoplay,
  Pagination,
  Navigation,
  Scrollbar,
  A11y,
  EffectFade,
  EffectCube
} from 'swiper/modules';
// 导入基础样式
import 'swiper/css';
// 导入功能模块样式
import 'swiper/css/autoplay';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/scrollbar';
import 'swiper/css/effect-fade';
import 'swiper/css/effect-cube';

// 定义幻灯片数据类型
export interface SlideData {
  id?: string | number;
  image: string;
  title?: string;
  description?: string;
  link?: string;
  [key: string]: any;
}

// 定义组件属性
interface SwiperBannerProps {
  // 轮播方向：horizontal/vertical
  direction?: 'horizontal' | 'vertical';
  // 是否循环播放
  loop?: boolean;
  // 是否自动播放
  autoplay?: boolean;
  // 自动播放配置（autoplay为true时生效）
  autoplayOptions?: SwiperOptions['autoplay'];
  // 每页显示数量
  slidesPerView?: number;
  // 轮播项间距（px）
  spaceBetween?: number;
  // 是否显示分页器
  pagination?: boolean;
  // 分页器配置（pagination为true时生效）
  paginationOptions?: {
    slot?: boolean; // 是否使用插槽自定义
    [key: string]: any;
  } & SwiperOptions['pagination'];
  // 是否显示导航按钮
  navigation?: boolean;
  // 导航按钮配置（navigation为true时生效）
  navigationOptions?: {
    slot?: boolean; // 是否使用插槽自定义
    [key: string]: any;
  } & SwiperOptions['navigation'];
  // 是否显示滚动条
  scrollbar?: boolean;
  // 滚动条配置（scrollbar为true时生效）
  scrollbarOptions?: SwiperOptions['scrollbar'];
  // 切换动画时长（ms）
  speed?: number;
  // 轮播效果：slide/fade/cube
  effect?: 'slide' | 'fade' | 'cube';
  // 容器额外类名
  containerClass?: string;

  slides?: SlideData[];
}

// 定义默认属性
const props = withDefaults(defineProps<SwiperBannerProps>(), {
  direction: 'horizontal',
  loop: true,
  autoplay: true,
  autoplayOptions: () => ({
    delay: 3000,
    disableOnInteraction: false
  }),
  slidesPerView: 1,
  spaceBetween: 0,
  pagination: true,
  paginationOptions: () => ({
    clickable: true,
    slot: false
  }),
  navigation: false,
  navigationOptions: () => ({
    slot: false
  }),
  scrollbar: false,
  scrollbarOptions: () => ({
    draggable: true
  }),
  speed: 300,
  effect: 'slide',
  containerClass: '',
  slides: [],
});

const modules = [A11y];
// 自动播放模块
if (props.autoplay) modules.push(Autoplay);
// 分页器模块
if (props.pagination) modules.push(Pagination);
// 导航模块
if (props.navigation) modules.push(Navigation);
// 滚动条模块
if (props.scrollbar) modules.push(Scrollbar);
// 动画效果模块
if (props.effect === 'fade') modules.push(EffectFade);
if (props.effect === 'cube') modules.push(EffectCube);

// 定义事件
const emit = defineEmits<{
  // 轮播实例回调
  (e: 'swiper-instance', instance: SwiperInstance): void;
  // 滑动切换事件
  (e: 'slide-change', index: number): void;
}>();

// 存储swiper实例
const swiperInstance = ref<SwiperInstance | null>(null);

// 处理swiper实例
const handleSwiperInstance = (instance: SwiperInstance) => {
  swiperInstance.value = instance;
  emit('swiper-instance', instance);
};

// 处理滑动切换
const handleSlideChange = () => {
  if (swiperInstance.value) {
    emit('slide-change', swiperInstance.value.activeIndex);
  }
};

defineExpose({
  // 下一张
  next: () => swiperInstance.value?.slideNext(),
  // 上一张
  prev: () => swiperInstance.value?.slidePrev(),
  // 跳转到指定索引
  to: (index: number) => swiperInstance.value?.slideTo(index),
  // 获取当前索引
  getCurrentIndex: () => swiperInstance.value?.activeIndex
});
</script>

<style scoped>
.swiper-container {
  width: 100%;
  overflow: hidden;
  position: relative;
}

:deep(.swiper-pagination-bullet) {
  width: 8px;
  height: 8px;
  background: rgba(255, 255, 255, 0.6);
  opacity: 1;
}

:deep(.swiper-pagination-bullet-active) {
  background: #fff;
  width: 8px;
  border-radius: 4px;
  transition: width 0.3s ease;
}

:deep(.swiper-button-prev),
:deep(.swiper-button-next) {
  color: #fff;
  width: 40px;
  height: 40px;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 50%;
}

:deep(.swiper-button-prev::after),
:deep(.swiper-button-next::after) {
  font-size: 16px;
  font-weight: bold;
}
.swiper-ct-pagination {
  display: flex;
  justify-content: center;
  margin-top: 16px;
}

.swiper-ct-button-prev,
.swiper-ct-button-next {
  color: #fff;
  width: 40px;
  height: 40px;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 50%;
}
.swiper-ct-button-prev:after,
.swiper-ct-button-next:after {
  font-size: 16px;
  font-weight: bold;
}

</style>