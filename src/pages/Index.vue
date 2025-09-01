<template>
  <div class="page-container">
    <NotLogin v-if="!isAuthenticated" />
    <WithRequest v-else />

    <MemeVoteButton :memeId="1">
      <template v-slot="{ onVote, isVoting }">
        <button @click="onVote">投票</button>
      </template>
    </MemeVoteButton>
    <Pagination :total="4" :page="1" :limit="1" @pagination=""/>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
import NotLogin from '@/pages/home/NotLogin.vue'
import WithRequest from '@/pages/home/WithRequest.vue'
import { useLoginStore } from '@/stores/login'
import MemeVoteButton from '@/components/MemeVoteButton.vue'
import Pagination from '@/components/ui/Pagination/index.vue';
import Loading from '@/components/ui/Loading/index.vue';

const loginStore = useLoginStore()
const { isAuthenticated } = storeToRefs(loginStore)

// 首页逻辑
</script>
