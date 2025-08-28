<template>
  <div>
    <el-form :model="form" :rules="rules" ref="projectFormRef" label-position="top">
      <!-- 必填字段 -->
      <el-form-item label="Project Icon" prop="projectIcon">
        <el-input v-model="form.projectIcon" placeholder="Enter Project Icon URL" />
      </el-form-item>

      <el-form-item label="Project Name" prop="projectName">
        <el-input v-model="form.projectName" placeholder="Enter Project Name" />
      </el-form-item>

      <!-- 可选项字段 -->
      <el-form-item label="Chains">
        <el-select v-model="form.chains" multiple placeholder="Select Chains (Optional)">
          <el-option label="Ethereum" value="ethereum"></el-option>
          <el-option label="Polygon" value="polygon"></el-option>
          <el-option label="Binance Smart Chain" value="bsc"></el-option>
        </el-select>
      </el-form-item>

      <el-form-item label="Symbol" prop="symbol">
        <el-input v-model="form.symbol" placeholder="Enter Symbol" />
      </el-form-item>

      <el-form-item label="Description" prop="description">
        <el-input type="textarea" v-model="form.description" placeholder="Enter Description" />
      </el-form-item>

      <el-form-item label="Twitter">
        <el-input v-model="form.twitter" placeholder="Enter Twitter URL (Optional)" />
      </el-form-item>

      <el-form-item label="Website">
        <el-input v-model="form.website" placeholder="Enter Website URL (Optional)" />
      </el-form-item>

      <el-form-item label="Telegram">
        <el-input v-model="form.telegram" placeholder="Enter Telegram URL (Optional)" />
      </el-form-item>

      <el-form-item>
        <el-button type="primary" @click="submitForm">Submit</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'

const projectFormRef = ref<FormInstance>()
const form = reactive({
  projectIcon: '',
  projectName: '',
  symbol: '',
  description: '',
  chains: [],
  twitter: '',
  website: '',
  telegram: '',
})

const rules = reactive<FormRules>({
  projectIcon: [{ required: true, message: 'Please input project icon', trigger: 'blur' }],
  projectName: [{ required: true, message: 'Please input project name', trigger: 'blur' }],
  symbol: [{ required: true, message: 'Please input symbol', trigger: 'blur' }],
  description: [{ required: true, message: 'Please input description', trigger: 'blur' }],
  // 其他字段不需要验证规则
})

const submitForm = async () => {
  if (!projectFormRef.value) return
  try {
    await projectFormRef.value.validate()
    console.log('Form submitted:', form)
    ElMessage.success('Form validation passed!')
    // 在这里执行表单提交后的逻辑，例如调用 API
  } catch (error) {
    console.log('Form validation failed:', error)
    ElMessage.error('Form validation failed, please check the fields.')
  }
}
</script>

<style scoped></style>
