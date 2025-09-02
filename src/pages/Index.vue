<template>
  <div class="home-page-container">
    <!-- <NotLogin v-if="!current?.user" />
    <WithRequest v-else /> -->
    <TopTitle/>
    <Banner/>
    <VoteList/>
    <!-- <MemeVoteButton :memeId="1">
      <template v-slot="{ onVote, isVoting }">
        <button @click="onVote">投票</button>
      </template>
    </MemeVoteButton> -->
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
// import NotLogin from '@/pages/home/NotLogin.vue'
// import WithRequest from '@/pages/home/WithRequest.vue'
import { useSessionStore } from '@/stores/session'
// import MemeVoteButton from '@/components/MemeVoteButton.vue'

import TopTitle from '@/pages/home/TopTitle.vue'
import Banner from '@/pages/home/Banner.vue'
import VoteList from '@/pages/home/VoteList.vue'

const loginStore = useSessionStore()
const { current } = storeToRefs(loginStore)

// 首页逻辑
</script>
<style scoped>
	.home-page-container {
		width: 1216px;
		margin: 0 auto;
	}
</style>
