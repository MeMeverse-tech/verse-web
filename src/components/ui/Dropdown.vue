<script setup lang="ts">
import { computed } from 'vue'

// 定义组件的 props 接口
interface DropdownOption {
  label: string
  value: number | string
}

// 使用 defineModel 创建双向绑定的 model
// 第一个参数是 prop 的名字，第二个是选项
const modelValue = defineModel<number | string>('modelValue', { required: true })
const options = defineModel<DropdownOption[]>('options', { required: true })

// 计算属性，用于显示当前选择的标签
const currentLabel = computed(() => {
  const selected = options.value.find((option) => option.value === modelValue.value)
  return selected ? selected.label : 'Select'
})

// 处理下拉菜单命令，更新 modelValue
const handleCommand = (command: number | string | object) => {
  modelValue.value = command as number | string
}
</script>

<template>
  <el-dropdown @command="handleCommand">
    <span class="el-dropdown--link">
      <slot>
        {{ currentLabel }}
      </slot>
      <svg-icon class="el-icon--right" icon-class="arrow-up"></svg-icon>
    </span>
    <template #dropdown>
      <el-dropdown-menu>
        <el-dropdown-item
          v-for="option in options"
          :key="option.value"
          :command="option.value"
          :disabled="modelValue === option.value"
        >
          <slot name="option" :option="option">
            {{ option.label }}
          </slot>
        </el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
</template>

<style scoped>
.el-dropdown--link {
  display: flex;
  align-items: center;
  color: #fff;
  outline: 0 none;
  cursor: pointer;
  height: 100%;
}
.el-icon--right {
  margin-left: 6px;
}
</style>
