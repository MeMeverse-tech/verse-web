<script setup lang="ts">
import { checkResult, client } from '@/utils/client'
import { showLoginIfNeed } from '@/utils/common'
import { onMounted, onUnmounted, shallowReactive } from 'vue'

const emit = defineEmits(['confirm'])

const { get, unmount } = client.bindComponent()

const state = shallowReactive({
  dialogVisible: false,
  userInput: '',
  imageUrl: '',
  total: 0,
  left: 0,
})

onMounted(async () => {
  const res = await get<{ total: number; left: number }>('/meme/ai/num')
  if (checkResult(res)) {
    state.total = res.data.total
    state.left = res.data.left
  }
})

onUnmounted(() => {
  unmount()
})

const openDialog = () => {
  if (!showLoginIfNeed()) {
    state.userInput = ''
    state.dialogVisible = true
  }
}

const getImageUrl = async () => {
  const res = await client.get('/meme/ai?userInput=' + state.userInput)
  console.log(res)
  // state.imageUrl = data.url
}
</script>
<template>
  <el-button type="primary" @click="openDialog">打开弹框</el-button>
  <el-dialog
    v-model="state.dialogVisible"
    title="AI Generate"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
  >
    <div>
      <h4>Please enter a description</h4>
      <el-input v-model="state.userInput" placeholder="Enter a description" type="textarea" />
      <el-button type="primary" @click="getImageUrl">
        Generate {{ state.left }} / {{ state.total }}
      </el-button>
      <div>
        <el-button @click="() => (state.dialogVisible = false)">Close</el-button>
        <el-button type="primary" @click="() => emit('confirm', state.imageUrl)">Confirm</el-button>
      </div>
    </div>
  </el-dialog>
</template>
