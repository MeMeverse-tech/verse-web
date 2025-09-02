<template>
  <svg :class="svgClass" aria-hidden="true">
    <use :xlink:href="iconName"/>
  </svg>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import { defineProps } from 'vue';

const props = defineProps<{
  iconClass: string;    // 图标类名（必传）
  className?: string;   // 自定义类名（可选）
  color?: string;       // 图标颜色（可选）
}>();

const iconName = computed(() => `#icon-${props.iconClass}`);

const svgClass = computed(() => {
  return props.className ? `svg-icon ${props.className}` : 'svg-icon';
});
</script>

<style scope lang="scss">
.sub-el-icon,
.nav-icon {
  display: inline-block;
  font-size: 15px;
  margin-right: 12px;
  position: relative;
}

.svg-icon {
  width: 1em;
  height: 1em;
  position: relative;
  vertical-align: -2px;
  fill: currentColor;
  transition: color 0.3s ease;
}
</style>