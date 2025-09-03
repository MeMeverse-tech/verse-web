<template>
	<div class="meme-list">
		<MemeFilters/>
		<div v-if="loading" class="meme-list__loading">
			<span>Loading....</span>
		</div>
		<div v-else-if="dataList.length == 0" class="meme-list__empty">
			<p class="empty-text">No Data</p>
		</div>
		<div v-else class="meme-list__content">
			<MemeListItem
				v-for="(item, index) in dataList"
				:key="item.id"
				:data="item"
				:index="index"
				:maxVotes="maxVotes"
			>
			</MemeListItem>
		</div>
	</div>
</template>
<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue';
import type { MemeDetail } from '@/const/model/meme';
import MemeListItem from './MemeListItem.vue';
import MemeFilters from './MemeFilters.vue';
import MemeVoteButton from '@/components/MemeVoteButton.vue';


export interface ListProps {
  dataList: MemeDetail[];
  loading?: boolean;
  showFilters?: boolean;
  showPagination?: boolean;
  pageSize?: number;
  currentPage?: number;
  maxVotes?: number
}

const props = withDefaults(defineProps<ListProps>(), {
  dataList: () => [],
  loading: false,
  showFilters: false,
  showPagination: false,
  pageSize: 12,
  currentPage: 1,
  maxVotes: 3
})

</script>
<style scoped lang="scss">

.meme-list {
	width: 1216px;
	margin: 0 auto;
}
.meme-list__content{
	display: grid;
  grid-template-columns: repeat(auto-fill, minmax(389px, 1fr));
  gap: 16px;
}

</style>