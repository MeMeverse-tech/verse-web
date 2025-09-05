<template>
	<div class="meme-list">
		<!-- filters -->
		<div class="meme-list__header" v-if="showFilters">
			<MemeFilters 
				:default-filters="{ 
	      	sortBy: sortBy,
	      	search: search  	
	      }"
				@filter-change="handleFilterChange"
			/>
			<div class="meme-list__uservotes" v-if="current?.user">
				<svg-icon class="icon-vote" icon-class="vote-ticket"/>
				<label>Remaining Votes:</label>
				<em>{{ voteInfo.left }}</em>
				<el-tooltip placement="bottom" effect="dark">
	        <template #content>
	          <div class="w-[280px] text-[14px]">
	            Remaining Votes message message message....
	          </div>
	        </template>
	        <svg-icon class="icon-question" icon-class="question"/>
	      </el-tooltip>
			</div>
		</div>
		
		<!-- list data -->
		<div v-if="memeStore.loading" class="meme-list__loading">
			<div class="loading-spinner"></div>
			<span>Loading....</span>
		</div>
		<div v-else-if="memeStore.total == 0" class="meme-list__empty">
			<p class="empty-text">No Data</p>
		</div>
		<div v-else class="meme-list__content">
			<MemeListItem
				v-for="(item, index) in memeStore.dataList"
				:key="item.id"
				:data="item"
				:index="index"
				:show-media="false"
				@did-vote="handleVoteSuccess"
			>
			</MemeListItem>
		</div>
		<!-- pagination -->
		<div 
			v-if="showPagination && memeStore.total > 0" 
			class="meme-list__pagination"
		>
			<Pagination
				:total="memeStore.total"
				:page-size="memeStore.pageSize"
				:current-page="memeStore.currentPage"
				@pagination="handlePaginationChange"
			/>
		</div>
	</div>
</template>
<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { ref, computed, watch, onMounted } from 'vue';
import { useMemeStore } from './meme.ts';
import MemeListItem from './MemeListItem.vue';
import MemeFilters from './MemeFilters.vue';
import MemeVoteButton from '@/components/MemeVoteButton.vue';
import { useSessionStore } from '@/stores/session'
import WalletAddress from './WalletAddress.vue'
import type { MemeDetail, FilterOptions, Pagination as  PaginationOptions} from '@/const/model/meme';
import { useUserStore } from '@/stores/user'

const loginStore = useSessionStore()
const { current } = storeToRefs(loginStore)

const { voteInfo } = useUserStore()

const memeStore = useMemeStore();

interface ListProps {
  showFilters?: boolean;
  showPagination?: boolean;
  pageSize?: number;
  currentPage?: number;
  sortBy?:number,
  search?: string
}

const props = withDefaults(defineProps<ListProps>(), {
  showFilters: true,
  showPagination: true,
  pageSize: 12,
  currentPage: 1,
  sortBy: 1,
  search: '',
})

console.log('props', props);

const initParams = ()=>{
	handlePaginationChange({
		currentPage: props.currentPage,
		pageSize: props.pageSize
	});
	memeStore.updateFilters({
		sortBy: props.sortBy,
		search: props.search
	});
}

const getData = async (params?: Partial<any>): Promise<void> => {
  await memeStore.fetchMemeList(params);
};

// 分页变更触发方法
const handlePaginationChange = (params: { currentPage: number, pageSize: number}):void =>{
	if (params.currentPage == memeStore.currentPage) return;

	memeStore.updatePagination({
		page: params.currentPage,
		limit: params.pageSize
	});
	getData();
}

// 筛选条件变更触发方法
const handleFilterChange = (params : Partial<FilterOptions> ): void =>{
	console.log('filters', props);
	memeStore.updateFilters(params);
	getData();
}

// 投票成功刷新列表
const handleVoteSuccess = (): void => {
  getData();
};


onMounted(()=>{
	initParams();
	getData();
});
</script>
<style scoped lang="scss">
.meme-list {
	width: 1216px;
	margin: 0 auto;
	font-family: 'Inter', sans-serif;
}
.meme-list__header {
	display: flex;
	justify-content: space-between;
}
.meme-list__uservotes {
	color: #fff;
	display: flex;
	align-items: center;
	font-size: 16px;
	line-height: 20px;
	gap: 2px;
	em {
		color: rgba(253, 201, 26, 1);
		font-weight: 900;
		font-style: normal;
		padding: 0 2px;
	}
	.icon-question {
		margin-left: 4px;
	}
}
	
.meme-list__loading .loading-spinner {
  width: 16px;
  height: 16px;
  border: 3px solid #f3f3f3;
  border-top: 3px solid rgba(253, 201, 26, 1);
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 8px;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
.meme-list__loading,
.meme-list__empty {
	color: rgba(255, 255, 255, 0.4);
	display: flex;
	justify-content: center;
	align-items: center;
	min-height: 200px;
}
.meme-list__content{
	display: grid;
  grid-template-columns: repeat(auto-fill, minmax(389px, 1fr));
  gap: 16px;
}
.meme-list__pagination {
	margin-top: 24px;
	display: flex;
	justify-content: center;
}

</style>