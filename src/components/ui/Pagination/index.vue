<template>
  <div :class="{ 'hidden': hidden }" class="pagination-container">
    <el-pagination
      :background="background"
      v-model:current-page="currentPage"
      v-model:page-size="pageSize"
      :layout="layout"
      :page-sizes="pageSizes"
      :pager-count="pagerCount"
      :total="total"
      :disabled="disabled"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
      :prev-icon="PrevIcon"
      :next-icon="NextIcon"
    >
    </el-pagination>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import PrevIcon from './PrevIcon.vue';
import NextIcon from './NextIcon.vue';
const props = defineProps({
  total: {
    require: true,
    type: Number
  },
  currentPage: {
    type: Number,
    default: 1
  },
  pageSize: {
    type: Number,
    default: 20
  },
  pageSizes: {
    type: Array,
    default() {
      return [10, 20, 30, 50]
    }
  },
  // 移动端页码按钮的数量端默认值5
  pagerCount: {
    type: Number,
    default: document.body.clientWidth < 768 ? 4 : 7
  },
  layout: {
    type: String,
    default: 'prev, pager, next'
  },
  background: {
    type: Boolean,
    default: true
  },
  hidden: {
    type: Boolean,
    default: false
  },
  disabled: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits()
const currentPage = computed({
  get() {
    return props.currentPage
  },
  set(val) {
    emit('update:currentPage', val)
  }
})
const pageSize = computed({
  get() {
    return props.pageSize
  },
  set(val){
    emit('update:pageSize', val)
  }
})

function handleSizeChange(val) {
  if (currentPage.value * val > props.total) {
    currentPage.value = 1
  }
  emit('pagination', { currentPage: currentPage.value, pageSize: val })
}

function handleCurrentChange(val) {
  emit('pagination', { currentPage: val, pageSize: pageSize.value })
}
</script>

<style scoped lang="scss">
.pagination-container {
  :deep(.el-pagination) {
    --el-pagination-button-bg-color: rgba(255, 255, 255, 0.1);
    --el-pagination-button-disabled-color: rgba(255, 255, 255, 0.3);
    --el-pagination-button-color: rgba(255, 255, 255, 0.8);
    --el-pagination-hover-color:  rgba(255, 255, 255, 1);
    --el-color-primary: rgba(255, 255, 255, 0.1); 
    --el-disabled-bg-color: rgba(255, 255, 255, 0.1);
    --el-fill-color-blank: rgba(255, 255, 255, 0.1); 
    --el-pagination-font-size: 16px; 
    --el-pagination-button-width: 36px;
    --el-pagination-button-height: 36px;
    --el-pagination-border-radius: 8px;
    .el-pagination.is-background .el-pager li.is-active {
      font-weight: bold;
    }
    .el-pagination.is-background .btn-next, 
    .el-pagination.is-background .btn-prev, 
    .el-pagination.is-background .el-pager li {
      margin: 0 6px;
    }
  }
}
.pagination-container.hidden {
  display: none;
}
</style>