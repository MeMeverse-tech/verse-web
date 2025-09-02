<template>
  <h1>----热度历史</h1>
  <el-table :data="state.data">
    <el-table-column prop="nickName" label="Name" />
    <el-table-column prop="voter" label="Voter" />
    <el-table-column prop="createTime" label="Create Time" />
  </el-table>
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
