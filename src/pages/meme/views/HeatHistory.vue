<template>
  <div class="meme-detail-box flex-col">
    <h1>Heat Boost History</h1>
    <div class="flex flex-col divide-y divide-[rgba(255,255,255,0.08)]">
      <div class="flex gap-4">
        <img src="https://github.com/benjamincanac.png" alt="" class="w-10 h-10 rounded-full" />
        <div class="flex flex-col">
          <h1>benjamincanac</h1>
          <div>2023-01-01 00:00:00</div>
          <div>Heat: 100</div>
          <div></div>
        </div>
      </div>
      <div>2</div>
    </div>
  </div>
</template>
<script setup lang="ts">
import type { HeatInfo } from '@/const/model/heatInfo'
import type { PageRequest, PageResponse } from '@/const/model/page'
import { checkResult, client } from '@/utils/client'
import { onMounted, onUnmounted, shallowReactive } from 'vue'

const props = defineProps<{
  memeId: number
}>()

const { request, unmount } = client.bindComponent()

type HistoryParams = PageRequest<{
  memeId: number
}>

const params = shallowReactive<HistoryParams>({
  page: 1,
  limit: 10,
  memeId: props.memeId,
})

const state = shallowReactive<{
  data: HeatInfo[]
}>({
  data: [],
})

onMounted(async () => {
  const result = await request<PageResponse<HeatInfo>>({
    url: `/meme/heat/history`,
    params,
  })
  if (checkResult(result)) {
    state.data = result.data.list
  }
})

onUnmounted(() => {
  unmount()
})
</script>
