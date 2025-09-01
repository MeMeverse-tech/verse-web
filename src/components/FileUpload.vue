<template>
  <el-upload
    :action="action"
    :headers="headers"
    :multiple="multiple"
    :limit="limit"
    :accept="accept"
    :before-upload="handleBeforeUpload"
    :on-exceed="handleExceed"
    :on-success="onSuccess"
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
import { ElMessage } from 'element-plus'
import type {
  UploadFile,
  UploadFiles,
  UploadInstance,
  UploadProps,
  UploadRawFile,
  UploadUserFile,
} from 'element-plus'
import { useSessionStore } from '@/stores/session'

const action = computed(() => {
  return '/api/file/upload?type=' + props.type
})

interface UploadResponse {
  readonly code: number
  readonly data: { readonly file: string }
  readonly message: string
}

interface FileUploadProps {
  multiple?: boolean
  type?: number
  limit?: number
  maxSize?: number // in MB
  accept?: string
  showFileList?: boolean
}

const session = useSessionStore()
const headers = computed(() => {
  return {
    token: session.current?.token,
  }
})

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
  (e: 'on-success', file: string): void
  (e: 'on-error', error: Error, file: UploadUserFile): void
  (e: 'on-progress', evt: any, file: UploadUserFile): void
}>()

const uploadRef = ref<UploadInstance>()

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

const onSuccess: UploadProps['onSuccess'] = (
  response: UploadResponse,
  uploadFile: UploadFile,
  uploadFiles: UploadFiles,
) => {
  ElMessage.success('Upload success')
  console.log('handleSuccess', response)
  emit('on-success', response.data.file)
}
</script>
