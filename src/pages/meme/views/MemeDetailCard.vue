<template>
  <div class="meme-detail-box flex-col">
    <div class="flex gap-6 items-center">
      <img :src="meme?.memeUrl" alt="" class="rounded-2xl w-[200px] h-[200px]" />
      <div class="relative flex flex-col gap-[24px] w-full">
        <div class="flex flex-col gap-2">
          <div class="flex justify-between">
            <h1 class="text-[32px] font-black leading-[40px]">{{ meme?.symbol }}</h1>
            <div class="flex gap-2">
              <div
                v-if="!isEmpty(meme?.twitter)"
                class="w-[28px] h-[28px]"
                @click="openUrl(meme?.twitter)"
              >
                <svg-icon icon-class="twitter-r" style="width: 100%; height: 100%" />
              </div>
              <div
                v-if="!isEmpty(meme?.telegram)"
                class="w-[28px] h-[28px]"
                @click="openUrl(meme?.telegram)"
              >
                <svg-icon icon-class="telegram-r" style="width: 100%; height: 100%" />
              </div>
              <div
                v-if="!isEmpty(meme?.website)"
                class="w-[28px] h-[28px]"
                @click="openUrl(meme?.website)"
              >
                <svg-icon icon-class="website-r" style="width: 100%; height: 100%" />
              </div>
            </div>
          </div>

          <p class="text-base text-[rgba(255,255,255,0.6)] leading-[20px]">{{ meme?.name }}</p>
        </div>
        <div class="flex justify-between h-[20px]">
          <span class="text-[rgba(255,255,255,0.6)]">Created by</span>
          <span>{{ formatAddress(meme?.creator ?? '') }}</span>
        </div>
        <div class="flex flex-col gap-3">
          <div class="flex gap-4 items-center h-[20px]">
            <div class="w-[44px]">Votes</div>
            <div class="grow bg-[rgba(253,201,26,0.15)] h-[12px] rounded-full overflow-clip">
              <div class="bg-[rgba(253,201,26,1)] h-full rounded-full" style="width: 50%" />
            </div>
            <div class="text-[rgba(253,201,26,1)] font-black w-[70px] flex justify-end">55.88%</div>
          </div>
          <div class="flex gap-4 items-center h-[20px]">
            <div class="w-[44px] tex">Heat</div>
            <div
              class="grow bg-gradient-to-br from-[rgba(252,200,25,0.1)] to-[rgba(255,98,239,0.1)] h-[12px] rounded-full overflow-clip"
            >
              <div class="gradient h-full rounded-full" style="width: 15%" />
            </div>
            <div
              class="font-black bg-clip-text gradient text-transparent w-[70px] flex justify-end"
            >
              15%
            </div>
          </div>
        </div>
      </div>
    </div>
    <p class="text-[16px] leading-[160%]">{{ meme?.memeDesc }}</p>
    <meme-vote-button>
      <template #default="{ onVote, isVoting }">
        <div
          v-loading="isVoting"
          class="flex cursor-pointer justify-center items-center gap-1 bg-[#FDC91A] text-[16px] sm:h-[52px] rounded-full text-[#111] overflow-clip"
          @click="onVote"
        >
          <svg-icon icon-class="meme-detail-vote" />
          <div>
            Vote <span v-if="isLogin">({{ voteInfo.left }}/{{ voteInfo.total }})</span>
          </div>
        </div>
      </template>
    </meme-vote-button>
  </div>
</template>
<script setup lang="ts">
import type { MemeDetail } from '@/const/model/meme'
import { useSessionStore } from '@/stores/session'
import { useUserStore } from '@/stores/user'
import { formatAddress, isEmpty } from '@/utils/string'
import { storeToRefs } from 'pinia'
import { onMounted } from 'vue'

const { isLogin } = storeToRefs(useSessionStore())
const { voteInfo } = storeToRefs(useUserStore())

defineProps<{
  meme?: MemeDetail
}>()

onMounted(() => {})

const openUrl = (url?: string) => {
  window.open(url, '_blank')
}
</script>
<style scoped>
@reference "tailwindcss";

.bg-g {
  @apply bg-gradient-to-br from-[rgba(252,200,25,0.1)] to-[rgba(255,98,239,0.1)];
}
.gradient {
  @apply bg-gradient-to-br from-[rgba(252,200,25,1)] to-[rgba(255,98,239,1)];
}
</style>
