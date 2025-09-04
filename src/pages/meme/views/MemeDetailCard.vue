<template>
  <div class="meme-detail-box flex-col">
    <div class="flex gap-6">
      <img :src="meme?.memeUrl" alt="" class="rounded-2xl" />
      <div class="relative flex flex-col gap-6 w-full">
        <div class="flex flex-col gap-2">
          <h1 class="text-[32px] font-black leading-[40px]">{{ meme?.name }}</h1>
          <h3 class="text-base text-[rgba(255,255,255,0.6)]">{{ meme?.symbol }}</h3>
        </div>
        <div class="flex justify-between h-[20px]">
          <span class="text-[rgba(255,255,255,0.6)]">Created by</span>
          <span>{{ truncateInMiddle(meme?.creator ?? '', 5) }}</span>
        </div>
      </div>
    </div>
    <p class="text-[16px] leading-[160%]">{{ meme?.memeDesc }}</p>
    <div
      class="flex justify-center items-center gap-1 bg-[#FDC91A] text-[16px] sm:h-[52px] rounded-full text-[#111]"
    >
      <svg-icon icon-class="meme-detail-vote" />
      <span>Vote(2/3)</span>
    </div>
  </div>
</template>
<script setup lang="ts">
import type { MemeDetail } from '@/const/model/meme'
import { truncateInMiddle } from '@/utils/string'
defineProps<{
  meme?: MemeDetail
}>()
</script>
