<script setup lang="ts">
import { checkResult, client } from '@/utils/client'
import { showLoginIfNeed } from '@/utils/common'
import { computed, onMounted, onUnmounted, reactive } from 'vue'

const emit = defineEmits(['confirm'])

const { get, unmount } = client.bindComponent()

const state = reactive({
  dialogVisible: false,
  userInput: '',
  isLoading: false,
  isGenerating: false,
  data: {
    total: 0,
    left: 0,
    url: '',
  },
})

const genText = computed(() => {
  if (state.isLoading) {
    return ''
  } else {
    return ` Generate ${state.data.left}/ ${state.data.total}`
  }
})

onMounted(async () => {})

onUnmounted(() => {
  unmount()
})

const open = async () => {
  if (!showLoginIfNeed()) {
    state.isLoading = true
    state.userInput = ''
    state.dialogVisible = true
    const res = await get<{ total: number; left: number }>('/meme/ai/num')
    if (checkResult(res)) {
      state.data = {
        url: '',
        ...res.data,
      }
    }
    state.isLoading = false
  }
}

const getImageUrl = async () => {
  state.isGenerating = true
  const res = await client.get<{ total: number; left: number; url: string }>(
    '/meme/ai?userInput=' + state.userInput,
  )
  if (checkResult(res)) {
    state.data = {
      ...res.data,
    }
  }
  state.isGenerating = false
}

const onConfirm = () => {
  emit('confirm', state.data.url)
  state.dialogVisible = false
}
</script>
<template>
  <slot :open="open" :is-loading="state.isLoading"></slot>

  <el-dialog
    v-model="state.dialogVisible"
    title="AI Generate"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
  >
    <div v-loading="state.isLoading">
      <h4>Please enter a description</h4>
      <el-input v-model="state.userInput" placeholder="Enter a description" type="textarea" />
      <el-button type="primary" @click="getImageUrl" :loading="state.isGenerating">
        {{ genText }}
      </el-button>
      <div>
        <el-button @click="() => (state.dialogVisible = false)">Close</el-button>
        <el-button type="primary" @click="onConfirm">Confirm</el-button>
      </div>
    </div>
  </el-dialog>
</template>
