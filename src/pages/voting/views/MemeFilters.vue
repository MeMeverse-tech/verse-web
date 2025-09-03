<template>
	<div class="meme-filters">
		<Dropdown v-model="params.sortBy" v-model:options="sortOptions">
      <template #option="{ option }">
        <span class="text-amber-300">{{ option.label }}</span>
      </template>
    </Dropdown>
	</div>	
</template>
<script setup lang="ts">
import { ref, onMounted, onUnmounted, shallowReactive, watch } from 'vue'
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
  limit: 9,
})


</script>

<style scoped lang="scss">
.meme-filters {

}
</style>