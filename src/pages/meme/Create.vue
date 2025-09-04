<template>
  <div class="w-[1000px] mx-auto">
    <h1>Create Your Meme <span>0 Gas</span></h1>
    <div class="visual-bg pt-[230px]">
      <div class="form-bg rounded-4xl p-10">
        <el-form :model="form" :rules="rules" ref="projectFormRef" label-position="top">
          <el-form-item label="Project Icon" prop="memeUrl">
            <div class="flex gap-10">
              <div
                class="w-[200px] h-[200px] rounded-2xl bg-[#262626] relative flex justify-center items-center overflow-clip"
              >
                <div class="flex flex-col justify-center items-center gap-2.5">
                  <div class="rounded-[8px] overflow-clip">
                    <img
                      v-if="form.memeUrl"
                      :src="form.memeUrl"
                      fit="contain"
                      class="w-[72px] h-[72px]"
                    />
                    <img v-else :src="emptyImage" class="w-[72px] h-[72px]" />
                  </div>
                  <span class="text-center leading-4 text-[rgba(255,255,255,0.6)]"
                    >Jpeg / png / webp / gif <br />Max Size:5MB</span
                  >
                </div>
                <file-upload
                  class="absolute top-0 right-0 w-full h-full"
                  @on-success="
                    (url: string) => {
                      form.memeUrl = url
                    }
                  "
                >
                  <template #trigger>
                    <div
                      class="rounded-2xl w-[200px] h-[200px] flex justify-center items-center"
                    ></div>
                  </template>
                </file-upload>
              </div>
              <div class="w-[200px] h-[200px] rounded-2xl bg-[#262626]">
                <ProjectImageGen @confirm="onAiImage">
                  <template #default="{ open, isLoading }">
                    <img :src="aiGenBtn" class="cursor-pointer" @click="open" />
                  </template>
                </ProjectImageGen>
              </div>
            </div>
          </el-form-item>

          <el-form-item label="Chains">
            <div
              class="flex gap-2 rounded-full p-4 border border-[#FDC91A] bg-[rgba(253,201,26,0.15)] justify-center items-center"
            >
              <img src="@/assets/images/chain-icon-97.png" width="24px" height="24px" />
              <span class="leading-5 text-[16px]">BNB Chain</span>
            </div>
          </el-form-item>

          <el-form-item label="Name" prop="name">
            <div class="m-input-wrapper">
              <input
                autocomplete="off"
                v-model="form.name"
                placeholder="Enter Project Name"
                class="input"
              />
            </div>
          </el-form-item>

          <el-form-item label="Symbol" prop="symbol">
            <div class="m-input-wrapper">
              <input
                autocomplete="off"
                v-model="form.symbol"
                placeholder="Enter Symbol"
                class="input"
              />
            </div>
          </el-form-item>

          <el-form-item label="Description" prop="memeDesc">
            <div class="m-textarea-wrapper">
              <textarea
                class="textarea resize-none"
                v-model="form.memeDesc"
                placeholder="Enter Description"
              />
            </div>
          </el-form-item>

          <el-form-item label="Twitter">
            <div class="m-input-wrapper">
              <input
                autocomplete="off"
                v-model="form.twitter"
                placeholder="Twitter URL (Optional)"
                class="input"
              />
            </div>
          </el-form-item>

          <el-form-item label="Website">
            <div class="m-input-wrapper">
              <input
                autocomplete="off"
                v-model="form.website"
                placeholder="Website URL (Optional)"
                class="input"
              />
            </div>
          </el-form-item>

          <el-form-item label="Telegram">
            <div class="m-input-wrapper">
              <input
                autocomplete="off"
                v-model="form.telegram"
                placeholder="Telegram URL (Optional)"
                class="input"
              />
            </div>
          </el-form-item>

          <el-form-item>
            <div
              style="--el-color-primary: #fdc91a"
              v-loading="loading"
              class="flex justify-center items-center w-full h-[52px] bg-[#FDC91A] rounded-full text-black text-base cursor-pointer overflow-clip"
              @click="submitForm"
            >
              Create
            </div>
          </el-form-item>
        </el-form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, shallowReactive } from 'vue'
import emptyImage from '@/assets/images/empty-img.png'
import aiGenBtn from '@/assets/images/ai-gen-btn.png'

import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import { checkResult, client } from '@/utils/client'
import { showLoginIfNeed } from '@/utils/common'
import ProjectImageGen from './views/ProjectImageGen.vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const projectFormRef = ref<FormInstance>()
const loading = ref(false)
const form = shallowReactive({
  memeUrl:
    'https://img.novaseeds.xyz/nova/img/YTQ4Mjk1MTUtZjg4Zi00Zjg2LThlMjgtZmQwZWYwYWM3Mzg5.jpeg',
  name: 'Reka Panda',
  symbol: 'TTC',
  memeDesc:
    'Progress is used to show the progress of current operation, and inform the user the current status.',
  chainId: 96,
  twitter:
    'https://www.figma.com/design/iQ5GWGaoR71H1e8zJj7KRq/MemeVerse-Web-1-%E5%89%8D%E7%AB%AF%E6%8F%90%E4%BA%A4?node-id=231-1826&t=1RY8NpVBdvuNdL4P-0',
  website:
    'https://www.figma.com/design/iQ5GWGaoR71H1e8zJj7KRq/MemeVerse-Web-1-%E5%89%8D%E7%AB%AF%E6%8F%90%E4%BA%A4?node-id=231-1826&t=1RY8NpVBdvuNdL4P-0',
  telegram: '',
})

const rules = reactive<FormRules>({
  memeUrl: [{ required: true, message: 'Project icon error', trigger: 'blur' }],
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
      loading.value = true
      const res = await client.post<number>('/meme/create', form)
      loading.value = false
      if (checkResult(res)) {
        ElMessage.success('Create success!')
        setTimeout(() => {
          router.push('/meme/' + res.data)
        }, 1000)
      } else {
        ElMessage.error(res.message)
      }
    } catch (error) {
      loading.value = false
    }
  }
}

const onAiImage = (url: string) => {
  form.memeUrl = url
}
</script>

<style scoped>
@reference "tailwindcss";

:root {
  --el-color-primary: green;
}
.visual-bg {
  background: transparent url('@/assets/images/meme-create-visual.png') top center/contain no-repeat;
}
.form-bg {
  background: #1b1b1b url('@/assets/images/meme-form-bg-2.png') right top/contain no-repeat;
  background-size: 382px 382px;
  color: white;
}
.img {
  @apply w-[72px] h-[72px] absolute top-0 left-0;
}

.m-input-wrapper {
  @apply flex items-center w-full border h-[50px] p-[16px] rounded-[10px] border-[rgba(255,255,255,0.1)];
  .input {
    @apply border-0 focus:outline-0 text-[16px] w-full placeholder:text-[rgba(255,255,255,0.4)];
  }
}

.m-textarea-wrapper {
  @apply flex items-center w-full border h-[112px] p-[16px] rounded-[10px] border-[rgba(255,255,255,0.1)];
  .textarea {
    @apply border-0 focus:outline-0  text-[16px] w-full h-full leading-[16px] resize-none placeholder:text-[rgba(255,255,255,0.4)];
  }
}

:deep(.el-form-item__label) {
  font-family: Inter;
  font-weight: 900;
  font-style: Black;
  font-size: 14px;
  color: white;
  line-height: 18px;
  letter-spacing: 0px;
}
:deep(.el-form-item:not(:last-child)) {
  margin-bottom: 32px;
}

:deep(.el-form-item:last-child) {
  margin-bottom: 0;
}
</style>
