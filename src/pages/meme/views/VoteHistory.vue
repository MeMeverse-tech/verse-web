<template>
  <h1>----投票历史</h1>
  <el-table :data="state.data">
    <el-table-column prop="point" label="Name" />
    <el-table-column prop="voter" label="Voter" />
    <el-table-column prop="createTime" label="Create Time" />
  </el-table>
</template>
<script setup lang="ts">
import type { PageResponse } from '@/const/model/page'
import { checkResult, client } from '@/utils/client'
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
