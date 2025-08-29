<template>
  <el-upload
    ref="uploadRef"
    v-model:file-list="fileList"
    :action="action"
    :headers="headers"
    :multiple="multiple"
    :limit="limit"
    :accept="accept"
    :show-file-list="showFileList"
    :before-upload="handleBeforeUpload"
    :on-exceed="handleExceed"
    :on-success="handleSuccess"
    :on-error="handleError"
    :on-progress="handleProgress"
    class="upload-component"
  >
    <template #trigger>
      <slot name="trigger">
        <el-button type="primary">Select File</el-button>
      </slot>
    </template>
  </el-upload>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { ElMessage, ElNotification } from 'element-plus'
import type { UploadInstance, UploadProps, UploadRawFile, UploadUserFile } from 'element-plus'
import { useSessionStore } from '@/stores/session'

const action = computed(() => {
  return '/api/file/upload?type=' + props.type
})

interface FileUploadProps {
  multiple?: boolean
  type?: number
  limit?: number
  maxSize?: number // in MB
  accept?: string
  showFileList?: boolean
}

const session = useSessionStore()
console.log('++', session.current)
const headers = computed(() => {
  return {
    token: session.current?.token,
  }
})
console.log('token', session.current?.token)

const props = withDefaults(defineProps<FileUploadProps>(), {
  multiple: false,
  type: 1,
  limit: 1,
  maxSize: 5, // 5MB
  accept: 'image/*',
  showFileList: false,
  tip: '',
})

const emit = defineEmits<{
  (e: 'on-success', response: any, file: UploadUserFile, fileList: UploadUserFile[]): void
  (e: 'on-error', error: Error, file: UploadUserFile, fileList: UploadUserFile[]): void
  (e: 'on-progress', evt: any, file: UploadUserFile, fileList: UploadUserFile[]): void
}>()

const uploadRef = ref<UploadInstance>()
const fileList = ref<UploadUserFile[]>([])

const handleBeforeUpload: UploadProps['beforeUpload'] = (rawFile: UploadRawFile) => {
  const isTypeValid =
    props.accept === '*' ||
    props.accept.split(',').some((type) => rawFile.type.startsWith(type.replace('*', '')))
  if (!isTypeValid) {
    ElMessage.error(`File type not supported. Please upload: ${props.accept}`)
    return false
  }

  const isSizeValid = rawFile.size / 1024 / 1024 < props.maxSize
  if (!isSizeValid) {
    ElMessage.error(`File size cannot exceed ${props.maxSize}MB!`)
    return false
  }
  return true
}

const handleExceed: UploadProps['onExceed'] = (files, uploadFiles) => {
  ElMessage.warning(
    `The limit is ${props.limit}, you selected ${files.length} files this time, add up to ${
      files.length + uploadFiles.length
    } totally`,
  )
}

const handleSuccess: UploadProps['onSuccess'] = (response, file, fileList) => {
  ElNotification({
    title: 'Success',
    message: `${file.name} uploaded successfully.`,
    type: 'success',
  })
  emit('on-success', response, file, fileList)
}

const handleError: UploadProps['onError'] = (error, file, fileList) => {
  ElNotification({
    title: 'Error',
    message: `${file.name} upload failed. ${error.message}`,
    type: 'error',
  })
  emit('on-error', error, file, fileList)
}

const handleProgress: UploadProps['onProgress'] = (evt, file, fileList) => {
  emit('on-progress', evt, file, fileList)
}

const submit = () => {
  uploadRef.value?.submit()
}

defineExpose({
  submit,
  clearFiles: uploadRef.value?.clearFiles,
  abort: uploadRef.value?.abort,
})
</script>
