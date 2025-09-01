<template>
  <div>
    <h1>Voting Page</h1>
    <div>
      <Dropdown v-model="params.sortBy" v-model:options="sortOptions">
        <template #option="{ option }">
          <span class="text-amber-300">{{ option.label }}</span>
        </template>
      </Dropdown>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Meme } from '@/const/model/meme'
import { client } from '@/utils/client'
import { onMounted, onUnmounted, shallowReactive, watch } from 'vue'
import Dropdown from '@/components/ui/Dropdown.vue'

const sortOptions = [
  { label: 'Hot', value: 1 },
  { label: 'Newest', value: 2 },
]

const params = shallowReactive({
  search: '',
  tag: '',
  // 是否交易 0-否交易 1-交易中
  tradeFlag: 0,
  // 排序 1-投票数 2-按创建时间 3-我创建的
  sortBy: 1,
  page: 1,
  limit: 10,
})

const fetchData = async () => {
  const res = await client.get<Meme[]>('/meme/list', {
    params: params,
    requireToken: false,
  })
  console.log('Data fetched:', res)
}

// 监听排序变化，重新获取数据
watch([() => params.sortBy, () => params.search], (newValue, oldValue) => {
  if (newValue !== oldValue) {
    fetchData()
  }
})

onMounted(() => {
  fetchData()
})
</script>

<style scoped></style>
