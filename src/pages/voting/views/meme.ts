import { defineStore } from "pinia";
import { ref, computed, watch, reactive } from 'vue';
import { client, checkResult } from '@/utils/client';
import type { Meme, FilterOptions, Pagination , MemeListParams} from '@/const/model/meme';
const { createReactiveRequest, request, unmount } = client.bindComponent()

export const useMemeStore = defineStore("memeList", () => {
	const dataList = ref<Meme[]>([]);
	const loading = ref(false);
	const total = ref(0);
	const pagination = ref<Pagination>({
    page: 1, // 当前页码，初始化为1
	  limit: 12, // 每页显示的数据
  });
  const filters = ref<FilterOptions>({
  	sortBy: 1, // 排序 1-投票数 2-按创建时间 3-我创建的
  	search: '', // 查询条件，关键字
	  tag: undefined, // 查询条件，tag
	  tradeFlag: undefined, // 是否交易 0-否交易 1-交易中
  });

  const currentPage = computed(() => pagination.value.page);
  const pageSize = computed(() => pagination.value.limit);

  const buildQueryParams = (): MemeListParams => {
    const params: MemeListParams = {
      page: pagination.value.page,
      limit: pagination.value.limit,
      sortBy: filters.value.sortBy,
    };
    
    if (filters.value.search) params.search = filters.value.search;
    if (filters.value.tag) params.tag = filters.value.tag;
    if (filters.value.tradeFlag !== undefined) params.tradeFlag = filters.value.tradeFlag;

    return params;
  };

	async function fetchMemeList(newParams?: Partial<MemeListParams>){
		loading.value = true;
		let oldParams = buildQueryParams();
		
		const queryParams = {
			...oldParams,
			...newParams
    };
    // const res = await client.get<number>('/meme/list', {
    // 	params: queryParams
    // });
    // if (checkResult(res)) {
    //   dataList.value = res.data?.list;
    //   total.value = res.data?.total;
    // }
    // loading.value = false;
		createReactiveRequest(
	    {
	      url: '/meme/list',
	      method: 'GET',
	      params: queryParams,
	      requireToken: false,
	    },
	    (response) => {
	    	if (checkResult(response)) {
				  dataList.value = response.data?.list;
				  total.value = response.data?.total;
				}
				loading.value = false;
	    }
	  )
	}

	const updateFilters = (newFilters: Partial<FilterOptions>) => {
    filters.value = { ...filters.value, ...newFilters };
    pagination.value.page = 1; // 重置到第一页
  };

  const updatePagination = (newPagination: Partial<Pagination>) => {
    pagination.value = { ...pagination.value, ...newPagination };
  };

  const resetFilters = (): void => {
    filters.value = {
      sortBy: 1,
      tag: undefined,
      tradeFlag: undefined,
      search: undefined,
    };
    pagination.value.page = 1;
  };


	return {
		dataList,
		loading,
		total,
		filters,
		pagination,
		currentPage,
		pageSize,
		// method	
    fetchMemeList,
    updateFilters,
    updatePagination,
    resetFilters
  };
});
