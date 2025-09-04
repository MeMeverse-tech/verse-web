<template>
  <div class="w-[1216px] text-white mx-auto flex gap-4 mt-8 items-stretch">
    <div class="flex flex-col gap-2 sm:w-[646px]">
      <meme-detail-card-skeleton v-if="state.loading" />
      <meme-detail-card v-else :meme="state.data" />
      <vote-history :meme-id="id" class="flex-1" />
    </div>
    <div class="flex flex-col gap-2 sm:w-[554px]">
      <heat-action :meme-id="id" />
      <heat-history :meme-id="id" />
    </div>
    <!-- <h1>Meme 详情</h1>
    <p v-if="id">Meme ID: {{ id }}</p>
    <div v-if="state.loading" :loading="state.loading">Loading</div>
    <div v-else>
      <meme-detail-card :meme="state.data" />
    </div>

    <vote-history :meme-id="id" />
    <heat-history :meme-id="id" /> -->
  </div>
</template>

<script setup lang="ts">
import VoteHistory from './views/VoteHistory.vue'
import HeatHistory from './views/HeatHistory.vue'
import HeatAction from './views/HeatAction.vue'
import MemeDetailCard from './views/MemeDetailCard.vue'

import { checkResult, client } from '@/utils/client'
import { onMounted, onUnmounted, reactive, shallowReactive } from 'vue'
import type { MemeDetail } from '@/const/model/meme'
import MemeDetailCardSkeleton from './views/MemeDetailCardSkeleton.vue'

const props = defineProps<{
  id: number
}>()

const state = shallowReactive<{
  loading: boolean
  data?: MemeDetail
}>({
  loading: false,
})

const { request, unmount } = client.bindComponent()

onMounted(async () => {
  state.loading = true
  const result = await request<MemeDetail>({
    url: `meme/${props.id}`,
    method: 'GET',
  })
  console.log(result)
  if (checkResult(result)) {
    state.data = result.data
    console.log(state.data)
  }
  state.loading = false
})
onUnmounted(() => {
  unmount()
})
</script>
