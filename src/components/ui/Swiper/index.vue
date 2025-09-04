<template>
  <div class="swiper-container" :class="containerClass">
    <Swiper
      :modules="modules"
      :direction="direction"
      :loop="loop"
      :height="height"
      :effect="effect"
      :autoplay="autoplay ? autoplayOptions : false"
      :slides-per-view="slidesPerView"
      :space-between="spaceBetween"
      :navigation="navigation ? navigationOptions : false"
      :pagination="pagination ? paginationOptions : false"
      :coverflow-effect="effect === 'coverflow' ? coverflowEffect : undefined"
      :scrollbar="scrollbar ? scrollbarOptions : false"
      :speed="speed"
      :grab-cursor="grabCursor" 
      :initial-slide="initialSlide"
      :centered-slides="centeredSlides"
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
            <a v-if="slide.link" :href="slide.link" :target="slide.linkTarget || '_self'">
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
import type { 
  Swiper as SwiperInstance, 
  SwiperOptions, 
  CoverflowEffectOptions 
} from 'swiper/types';

// 导入需要的模块
import {
  Autoplay,
  Pagination,
  Navigation,
  Scrollbar,
  A11y,
  EffectFade,
  EffectCube,
  EffectCoverflow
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
import 'swiper/css/effect-coverflow';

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
  // 高度
  height?: number,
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
  effect?: 'slide' | 'fade' | 'cube' | 'coverflow';
  // coverflow效果配置（effect为coverflow时生效）
  coverflowEffect?: CoverflowEffectOptions;
  // 容器额外类名
  containerClass?: string;

  slides?: SlideData[];
  // 鼠标悬停时是否显示抓手光标
  grabCursor?: boolean;
  // 是否居中显示当前slide（适合多slide显示）
  centeredSlides?: boolean;
  // 初始展示的slide索引（默认0，设置为1即展示第二个）
  initialSlide?: number;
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
  height: undefined,
  speed: 300,
  effect: 'slide',
  coverflowEffect: () => ({
    rotate: 0,
    stretch: 0,
    depth: 0,
    modifier: 1,
    slideShadows: true
  }),
  slides: () => [],
  containerClass: '',
  grabCursor: false,  // 默认不启用抓手光标
  centeredSlides: false, // 默认不居中显示（单slide时可不启用）
  initialSlide: 1,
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
if (props.effect === 'coverflow') modules.push(EffectCoverflow);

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

.swiper-slide img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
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
:deep(.swiper-grab) {
  cursor: grab;
}

:deep(.swiper-grabbing) {
  cursor: grabbing;
  user-select: none; 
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