<script setup lang="ts">
import { ref } from 'vue'

const dialogVisible = ref(false)

const openDialog = () => {
  dialogVisible.value = true
}
</script>
<template>
  <el-button type="primary" @click="openDialog">打开弹框</el-button>
  <el-dialog v-model="dialogVisible">
    <h2>Hello world</h2>
  </el-dialog>
</template>
