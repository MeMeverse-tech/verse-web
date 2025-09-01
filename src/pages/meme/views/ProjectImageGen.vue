<script setup lang="ts">
import { client } from '@/utils/client'
import { shallowReactive } from 'vue'

const emit = defineEmits(['confirm'])

const state = shallowReactive({
  dialogVisible: false,
  userInput: '',
  imageUrl: '',
})

const openDialog = () => {
  state.userInput = ''
  state.dialogVisible = true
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
      <el-button type="primary" @click="getImageUrl">Generate</el-button>
      <div>
        <el-button @click="() => (state.dialogVisible = false)">Close</el-button>
        <el-button type="primary" @click="() => emit('confirm', state.imageUrl)">Confirm</el-button>
      </div>
    </div>
  </el-dialog>
</template>
