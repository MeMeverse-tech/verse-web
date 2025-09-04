<script setup lang="ts">
import { checkResult, client } from '@/utils/client'
import { showLoginIfNeed } from '@/utils/common'
import { isEmpty } from '@/utils/string'
import { ElMessage } from 'element-plus'
import { computed, ref, shallowReactive } from 'vue'

const props = defineProps({
  memeId: {
    type: Number,
    default: 0,
  },
})

const heatUrl = defineModel('heatUrl', { default: '' })

const loading = ref(false)
const isHeated = computed(() => {
  return !isEmpty(heatUrl.value)
})

const state = shallowReactive({
  memeId: props.memeId,
  url: heatUrl.value,
})

const onSubmit = async () => {
  if (!showLoginIfNeed()) {
    loading.value = true
    const result = await client.post('/meme/twitter/url', {
      ...state,
    })
    if (checkResult(result)) {
      ElMessage.success('Heat success!')
    } else {
      ElMessage.error(result.message)
    }
    loading.value = false
  }
}
</script>
<template>
  <div class="meme-detail-box flex-col relative">
    <img
      src="@/assets/images/meme-detail-heat-bg.png"
      alt=""
      class="absolute top-0 right-0 sm:w-[220px] sm:h-[220px]"
    />
    <div class="absolute top-6 right-6">
      <svg-icon icon-class="info24" style="width: 24px; height: 24px" />
    </div>
    <img src="@/assets/images/meme-detail-heat-title.png" alt="" width="418px" height="88px" />
    <div
      class="flex justify-center items-center gap-1 bg-gradient-to-br sm:h-[52px] from-[#FCC819] to-[#FF62EF] rounded-full"
    >
      <img src="@/assets/images/hot16-yellow.png" class="w-4 h-4" />
      <span class="text-black text-base font-black">Help CZB's heat !</span>
    </div>
    <div class="flex justify-center items-center gap-2 w-full">
      <div
        class="flex items-center border px-4 rounded-full h-[42px] grow"
        :class="{
          'border-[#FDC91A]': !isHeated,
          'bg-[rgba(255,255,255,0.06)] border-[rgba(255,255,255,0.1)]': isHeated,
        }"
      >
        <input
          class="border-none outline-none text-[14px] w-full"
          :class="{
            'text-[rgba(255,255,255,0.6)]': isHeated,
          }"
          v-model="heatUrl"
          placeholder="Enter heat link"
          :disabled="isHeated"
        />
      </div>
      <div
        style="--el-color-primary: #fdc91a"
        v-loading="loading"
        class="flex justify-center items-center text-[14px] h-[42px] rounded-full px-[20px] overflow-clip"
        :class="{
          'cursor-not-allowed bg-[rgba(255,255,255,0.06)] text-[rgba(255,255,255,0.2)]': isHeated,
          'bg-[#FDC91A] text-black cursor-pointer transition hover:ring': !isHeated,
        }"
        @click="!isHeated ? onSubmit() : null"
      >
        <span>Submit</span>
      </div>
    </div>
  </div>
</template>
