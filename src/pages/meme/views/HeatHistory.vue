<template>
  <div class="meme-detail-box flex-col">
    <h1>Heat Boost History</h1>
    <div class="flex flex-col divide-y divide-[rgba(255,255,255,0.08)]">
      <div
        class="flex gap-4 not-last:pb-4 not-first:mt-4 shrink"
        v-for="item in state.data"
        @click="goSource(item)"
      >
        <img :src="item.headImage" alt="" class="w-10 h-10 rounded-full" />
        <div class="flex flex-col gap-4">
          <div class="flex flex-col gap-1">
            <div class="flex gap-2 items-center justify-between">
              <div class="flex items-center gap-2">
                <span class="text-[16px] font-black leading-[20px]">{{ item.nickName }}</span>

                <div
                  class="text-[rgba(255,255,255,0.6)] text-[14px] flex flex-nowrap flex-1 shrink"
                >
                  <div class="shrink truncate">@{{ item.account }}</div>
                  <div class="mx-1">·</div>
                  <div class="whitespace-nowrap">
                    {{ formatTime(item.publishTime * 1000, 'MMM D h:mm a') }}
                  </div>
                </div>
              </div>
              <div class="flex gap-1 shrink items-center">
                <span class="font-black text-[#FDC91A] text-[14px]">10.11</span>
                <div class="w-[14px] h-[14px]">
                  <svg-icon icon-class="heat" style="width: 100%; height: 100%" />
                </div>
              </div>
            </div>
            <p class="text-[14px] leading-[160%]">
              {{ item.content }}
            </p>
          </div>
          <!-- <img :src="item.imageList" alt="" class="w-ful rounded-2xl" /> -->
          <img
            src="https://pbs.twimg.com/media/GzLh5YEW0AAMMws?format=jpg&name=medium"
            alt=""
            srcset=""
            class="rounded-2xl"
          />
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import type { HeatInfo } from '@/const/model/heatInfo'
import type { PageRequest, PageResponse } from '@/const/model/page'
import { checkResult, client } from '@/utils/client'
import { formatTime } from '@/utils/string'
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

const goSource = (info: HeatInfo) => {
  window.open(info.baseUrl, '__blank')
}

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
