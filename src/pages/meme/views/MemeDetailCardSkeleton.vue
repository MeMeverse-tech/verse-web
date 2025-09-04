<template>
  <div class="meme-detail-box flex-col">
    <el-skeleton loading>
      <template #template>
        <div class="flex flex-col gap-6">
          <div class="flex gap-6 items-center">
            <el-skeleton-item
              variant="image"
              style="width: 200px; height: 200px; border-radius: 16px; flex-shrink: 0"
            />
            <div class="relative flex flex-col gap-[24px] w-full">
              <div class="flex flex-col gap-2">
                <el-skeleton-item variant="text" style="width: 40%; height: 68px" />
              </div>
              <el-skeleton-item variant="text" style="width: 60%; height: 20px" />
              <el-skeleton-item variant="text" style="flex-grow: 1; height: 52px" />
            </div>
          </div>
          <el-skeleton-item variant="text" style="flex-grow: 1; height: 16px" />
        </div>
      </template>
    </el-skeleton>
  </div>
</template>
<script setup lang="ts">
import type { MemeDetail } from '@/const/model/meme'
defineProps<{
  meme?: MemeDetail
}>()
</script>
<style scoped>
@reference "tailwindcss";

.bg-g {
  @apply bg-gradient-to-br from-[rgba(252,200,25,0.1)] to-[rgba(255,98,239,0.1)];
}
.gradient {
  @apply bg-gradient-to-br from-[rgba(252,200,25,1)] to-[rgba(255,98,239,1)];
}
</style>
