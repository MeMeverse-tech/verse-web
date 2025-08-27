<template>
  <div>
    <!-- 使用 v-slot 来接收 connect 函数 -->
    <Connect v-slot="{ connect }">
      <!-- 现在你可以在插槽内容中自由使用 connect 函数 -->
      <button class="border border-solid border-black rounded-2xl p-4" @click="connect">
        自定义连接按钮
      </button>
    </Connect>

    <RouterLink to="/about">关于我们</RouterLink>
  </div>
</template>

<script setup lang="ts">
import Connect from '@/components/Connect.vue'
</script>
