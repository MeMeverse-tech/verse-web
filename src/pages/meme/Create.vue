<template>
  <h1>Create Your Meme <span>0 Gas</span></h1>
  <meme-vote-button :memeId="1">
    <template #default="{ onVote, isVoting }">
      <el-button type="primary" :disabled="isVoting" @click="onVote"> Vote </el-button>
    </template>
  </meme-vote-button>
  <div>
    <el-form :model="form" :rules="rules" ref="projectFormRef" label-position="top">
      <el-form-item label="Project Icon" prop="projectIcon">
        <file-upload
          @on-success="
            (url: string) => {
              form.memeUrl = url
            }
          "
        >
          <el-button type="primary">Select File</el-button>
        </file-upload>
        <el-image :src="form.memeUrl" fit="contain" width="100px" height="100px" />
        <el-input v-model="form.memeUrl" placeholder="Enter Project Icon URL" />

        <project-image-gen></project-image-gen>
      </el-form-item>

      <el-form-item label="Name" prop="name">
        <el-input v-model="form.name" placeholder="Enter Project Name" />
      </el-form-item>

      <el-form-item label="Chains">
        <el-select v-model="form.chainId" multiple placeholder="Select Chains (Optional)">
          <el-option label="Ethereum" value="ethereum"></el-option>
          <el-option label="Polygon" value="polygon"></el-option>
          <el-option label="Binance Smart Chain" value="bsc"></el-option>
        </el-select>
      </el-form-item>

      <el-form-item label="Symbol" prop="symbol">
        <el-input v-model="form.symbol" placeholder="Enter Symbol" />
      </el-form-item>

      <el-form-item label="Description" prop="memeDesc">
        <el-input type="textarea" v-model="form.memeDesc" placeholder="Enter Description" />
      </el-form-item>

      <el-form-item label="Twitter">
        <el-input v-model="form.twitter" placeholder="Twitter URL (Optional)" />
      </el-form-item>

      <el-form-item label="Website">
        <el-input v-model="form.website" placeholder="Website URL (Optional)" />
      </el-form-item>

      <el-form-item label="Telegram">
        <el-input v-model="form.telegram" placeholder="Telegram URL (Optional)" />
      </el-form-item>

      <el-form-item>
        <el-button type="primary" @click="submitForm">Submit</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, shallowReactive } from 'vue'
import ProjectImageGen from './views/ProjectImageGen.vue'

import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import { checkResult, client } from '@/utils/client'
import { showLoginIfNeed } from '@/utils/common'

const projectFormRef = ref<FormInstance>()
const form = shallowReactive({
  memeUrl: '',
  name: '123',
  symbol: '44',
  memeDesc: '111',
  chainId: 96,
  twitter: '',
  website: '',
  telegram: '',
})

const rules = reactive<FormRules>({
  tag: [{ required: true, message: 'Please input project icon', trigger: 'blur' }],
  name: [{ required: true, message: 'Please input project name', trigger: 'blur' }],
  symbol: [{ required: true, message: 'Please input symbol', trigger: 'blur' }],
  memeDesc: [{ required: true, message: 'Please input description', trigger: 'blur' }],
})

const submitForm = async () => {
  if (!showLoginIfNeed()) {
    if (!projectFormRef.value) return
    try {
      await projectFormRef.value.validate()
      const res = await client.post<number>('/meme/create', form)
      if (checkResult(res)) {
        ElMessage.success('Create success!')
      } else {
        ElMessage.error(`Create failed! reason:${res.message}`)
      }
    } catch (error) {
      console.log('Form validation failed:', error)
      ElMessage.error('Form validation failed, please check the fields.')
    }
  }
}
</script>

<style scoped></style>
