<template>
  <div class="meme-detail-box text-white flex-col">
    <h1 class="text-[20px] font-black leading-[24px]">Vote History</h1>
    <div>
      <div class="grid grid-cols-3 px-3 text-[rgba(255,255,255,0.6)] h-[26px]">
        <span>User</span>
        <span class="text-center">Num</span>
        <span class="text-right">Vote Time</span>
      </div>
      <div
        v-for="item in state.data"
        class="grid grid-cols-3 px-3 text-white h-[42px] rounded-lg items-center hover:bg-[rgba(255,255,255,0.1)]"
      >
        <div>{{ formatAddress(item.voter) }}</div>
        <div class="text-center">{{ item.point }}11</div>
        <div class="text-right text-[rgba(255,255,255,0.6)]">
          {{ formatTime(item.createTime * 1000) }}
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import type { PageResponse } from '@/const/model/page'
import { checkResult, client } from '@/utils/client'
import { formatAddress, formatTime } from '@/utils/string'
import { onMounted, onUnmounted, shallowReactive } from 'vue'

const props = defineProps<{
  memeId: number
}>()
const { request, unmount } = client.bindComponent()
const params = shallowReactive({
  memeId: props.memeId,
  page: 1,
  limit: 10,
})

const state = shallowReactive<{
  data: Item[]
}>({
  data: [],
})
interface Item {
  readonly memeId: number
  readonly point: number
  readonly voter: string
  readonly createTime: number
}

onMounted(async () => {
  const result = await request<PageResponse<Item>>({
    url: `/meme/vote/history`,
    params,
  })
  console.log(result.data.list)
  if (checkResult(result)) {
    state.data = result.data.list
  }
})

onUnmounted(() => {
  unmount()
})
</script>
