<template>
	<div class="ranking-section">
		<h2>Top3 memes of this week</h2>
		<div class="ranking-main" @click="handleClick">
			<p>Will receive a reward of 1000000 gem</p>
			<ul class="meme-list">
				<li 
					v-for="item, index in displayList"
					:key="item.id"
					class="meme-item"
					:data-rank="index + 1"
				>
					<div class="meme-image">
						<img v-if="item.memeUrl" :src="item.memeUrl" :alt="item.name"/>
					</div>
					<div class="meme-info">
						<div class="meme-ticker">
							{{ item.id ? item.symbol : '--'}}
						</div>
						<div class="meme-votenum">
							<em>{{ item.id ? item.vote : '--'}}</em>
							<label>Votes</label>
						</div>
					</div>
				</li>
			</ul>
		</div>
	</div>
</template>
<script setup lang="ts">
import { ref , computed, onMounted } from 'vue';
import { useRouter } from "vue-router";
import { client, checkResult } from '@/utils/client';
import type { Meme } from '@/const/model/meme';

const { createReactiveRequest, unmount } = client.bindComponent()

const router = useRouter();
const loading = ref(false);

// ranking数据
const dataList = ref<Meme[]>([]);

const defaultMeme: Meme = {
	id: 0,
  name: '',
  symbol: '',
  memeDesc: '',
  memeUrl: '',
  chainId: 0, 
  twitter: '',
  website: '',
  telegram: '',
  vote: 0,
  creator: '',
  myVote: 0,
  heat: 0,
  sortNo: 0,
  statusFlag: 0 
}

const displayList = computed<Meme[]>(()=>{
	const result: Meme[] = [];
  const list = [...dataList.value];
  
  // 填充3个位置
  for (let i = 0; i < 3; i++) {
    if (list[i]) {
      result.push(list[i] as Meme);
    } else {
      result.push(defaultMeme);
    }
  }
  
  return result;
});

function getData() {
	loading.value = true;
	
	createReactiveRequest(
    {
      url: '/meme/weekly/top',
      method: 'GET',
      requireToken: false,
    },
    (response) => {
    	if (checkResult(response)) {
			  dataList.value = response.data;
			}
			loading.value = false;
    }
  )
}

function handleClick() {
	router.push('/ranking');
}

onMounted(()=>{
	getData();
});
</script>
<style scoped lang="scss">
.ranking-section {
	h2 {
		font-family: 'Inter', sans-serif;
		font-weight: 900;
		font-size: 32px;
		line-height: 40px;
		color: #fff;
	}
}
.ranking-main {
	height: 210px;
	border-radius: 32px;
	margin-top: 24px;
	padding: 32px;
	overflow: hidden;
	cursor: pointer;
	border: 1px solid;
	border-image-source: 
		linear-gradient(135deg, #FFC500 0%, #FF52F6 100%),
		linear-gradient(135deg, color(display-p3 0.988 0.784 0.098) 0%, color(display-p3 1.000 0.384 0.937) 100%);
	background: 
		linear-gradient(135deg, #FFC500 0%, #FF52F6 100%),
		linear-gradient(135deg, color(display-p3 0.988 0.784 0.098) 0%, color(display-p3 1.000 0.384 0.937) 100%);
	p {
		font-family: 'Inter', sans-serif;
		font-weight: 900;
		font-size: 18px;
		line-height: 22px;
	}
}
.meme-list {
	display: flex;
	align-items: center;
	gap: 16px;
	margin-top: 12px;
}

.meme-item {
	flex: 1;
	background-color: #111;
	border-radius: 16px;
	overflow: hidden;
	height: 112px;
	display: flex;
	flex-wrap: nowrap;
	padding: 16px;
	gap: 16px;
	.meme-image {
		width: 80px;
		height: 80px;
		border-radius: 8px;
		border: 1px solid;
		padding: 3px;
		overflow: hidden;
		flex-shrink: 0;
		img {
			width: 100%;
			height: 100%;
			border-radius: 6px;
		}
	}
	.meme-info {
		color: #fff;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		flex: 1 1 0;
		.meme-ticker {
			font-family: 'Inter', sans-serif;
			font-size: 18px;
			line-height: 22px;
			font-weight: 900;
			word-break: break-all;
		}
		.meme-votenum {
			word-break: break-all;
			em {
				font-family: 'Anton-Regular', sans-serif;
				color: #FDC91A;
				font-size: 32px;
				line-height: 48px;
				font-style: normal;
			}
			label {
				font-family: 'Inter', sans-serif;
				color: rgba(255, 255, 255, 0.6);
				font-weight: 400;
				font-size: 14px;
				line-height: 18px;
				margin-left: 8px;
			}
		}
	}
	&::after {
		content: '';
		display: block;
		right: 0;
		width: 92px;
		height: 80px;
		flex-shrink: 0;
	}
	&[data-rank="1"] {
		background-image: url('@/assets/images/ranking-deck-1.png');
		background-size: 373px 112px;
		background-position: right bottom;
		&::after{
			background: url('@/assets/images/ranking-icon-1.png') no-repeat;
			background-size: 100% 100%;
		}
		.meme-image {
			border-color: #FCC200;
		}
	}
	&[data-rank="2"] {
		background-image: url('@/assets/images/ranking-deck-2.png');
		background-size: 373px 112px;
		background-position: right bottom;
		&::after{
			background: url('@/assets/images/ranking-icon-2.png') no-repeat;
			background-size: 100% 100%;
		}
		.meme-image {
			border-color: #94C5D5;
		}
	}
	&[data-rank="3"] {
		background-image: url('@/assets/images/ranking-deck-3.png');
		background-size: 373px 112px;
		background-position: right bottom;
		&::after{
			background: url('@/assets/images/ranking-icon-3.png') no-repeat;
			background-size: 100% 100%;
		}
		.meme-image {
			border-color: #C18259;
		}
	}
}
</style>
