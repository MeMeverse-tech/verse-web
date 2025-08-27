<template>
  <div class="page-container">
    <NotLogin v-if="!isAuthenticated" />
    <WithRequest v-else />

    <MemeVoteButton :memeId="1">
      <template v-slot="{ onVote, isVoting }">
        <button @click="onVote">投票</button>
      </template>
    </MemeVoteButton>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
import NotLogin from '@/pages/home/NotLogin.vue'
import WithRequest from '@/pages/home/WithRequest.vue'
import { useLoginStore } from '@/stores/login'
import MemeVoteButton from '@/components/MemeVoteButton.vue'

const loginStore = useLoginStore()
const { isAuthenticated } = storeToRefs(loginStore)

// 首页逻辑
</script>
