<template>
	<div class="meme-filters">
		<Dropdown 
			class="meme-filters__dropdown" 
			v-model="params.sortBy" 
			v-model:options="sortOptions" 
			popper-class="meme-filters__popper"
			@command="handleSortChange"
		>
      <template #option="{ option }">
        <span class="text-amber-300">{{ option.label }}</span>
      </template>
    </Dropdown>
    <div class="meme-filters__search">
      <el-input
        clearable
        type="text"
        size="large"
        v-model="params.search"
        :placeholder="searchPlaceholder"
        @keydown.enter="handleSearchChange"
        @clear="handleSearchClear"
      >
      	<template #prefix>
      		<svg-icon class="text-white" icon-class="search"/>
      	</template>
      </el-input>
    </div>
	</div>	
</template>
<script setup lang="ts">
import { ref, onMounted, onUnmounted, shallowReactive, watch } from 'vue'
import Dropdown from '@/components/ui/Dropdown.vue'
import type { FilterOptions, Pagination as  PaginationOptions} from '@/const/model/meme';


interface SortOption {
  label: string
  value: number
}

interface Props {
	defaultFilters?: Partial<FilterOptions>
	searchPlaceholder?: string
}

const sortOptions: SortOption[] = [
  { label: 'Hot', value: 1 },
  { label: 'Newest', value: 2 },
];

const props = withDefaults(defineProps<Props>(), {
	defaultFilters: ()=>({}),
	searchPlaceholder: 'Search meme',
})

const params = shallowReactive({
	sortBy: 1,
  search: '',
  tag: undefined,
  tradeFlag: undefined,
  ...props.defaultFilters
})

// 定义事件
const emit = defineEmits<{
  (e: 'filter-change', params: Partial<FilterOptions>): void
}>();


function  handleSortChange(sortBy: number) {
	params.sortBy = sortBy;
	emit('filter-change', {...params})
}

function handleSearchChange() {
	emit('filter-change', {...params});
}

function handleSearchClear(argument) {
	params.search = '';
	emit('filter-change', {...params});
}
</script>

<style scoped lang="scss">
.meme-filters {
	font-family: 'Inter', sans-serif;
	margin-bottom: 24px;
	display: flex;
	gap: 12px;
}
.meme-filters__dropdown {
	--el-color-primary: #fff;
	width: 112px;
	height: 42px;
	background-color: rgba(255, 255, 255, 0.08);
	border-radius: 100px;
	color: #fff;
	display: flex;
	align-items: center;
	justify-content: center;
}
:deep(.meme-filters__popper) {
	// TODO 不起作用
	
}
.meme-filters__search :deep(.el-input){
	width: 403px;
	--el-input-height: 42px;
	--el-component-size-large: 42px;
	--el-input-text-color: #fff;
	--el-input-bg-color: transparent;
	--el-input-border-radius: 100px;
	--el-input-border-color: rgba(255, 255, 255, 0.1);
	--el-border-color-hover: rgba(255, 255, 255, 0.2);
	--el-input-focus-border-color: rgba(255, 255, 255, 0.2);
	--el-input-placeholder-color: rgba(255, 255, 255, 0.4);
}
</style>