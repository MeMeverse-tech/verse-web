<template>
  <div class="header-wrap">
    <div class="logo-content">
      <h1>
        <a href="/" class="logo-title">memeverse</a>
      </h1>
    </div>
    <nav class="nav-content">
      <router-link to="/" active-class="active">Home</router-link>
      <router-link :to="{ name: 'MemeCreate' }" active-class="active">Create</router-link>
      <router-link to="/voting" active-class="active">Voting</router-link>
      <router-link to="/launch" active-class="active">Launch</router-link>
      <router-link to="/dashboard" active-class="active">Dashboard</router-link>
    </nav>
    <wallet-address v-if="current?.user">
      <template #default="{ address }">
        <span class="address">{{ address }}</span>
      </template>
    </wallet-address>
    <connect v-else>
      <template #default="{ connect }">
        <button class="connect-btn" @click="connect">Connect Wallet</button>
      </template>
    </connect>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useSessionStore } from '@/stores/session'
import WalletAddress from './WalletAddress.vue'

const loginStore = useSessionStore()
const { current } = storeToRefs(loginStore)
</script>

<style scoped lang="scss">
/* 您可以在这里为 header 添加特定的样式 */
.header-wrap {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 84px;
  padding-left: 24px;
  padding-right: 24px;
  font-family: 'Inter', sans-serif;
}
.logo-content {
  width: 300px;
  a {
    display: block;
    text-indent: -9999px;
    background: url('@/assets/images/logo.png') no-repeat center left;
    background-size: 300px auto;
  }
}
.nav-content {
  position: absolute;
  left: 50%;
  height: 100%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 24px;
  font-size: 16px;
  line-height: 20px;
  color: #fff;
  font-weight: 500;
  z-index: 2;
  a {
    transition: all 0.3s ease;
  }
  .active {
    color: #fdc91a;
    font-weight: 900;
  }
}

.address {
  font-family: Inter;
  font-weight: 400;
  font-style: Regular;
  font-size: 14px;
  line-height: 18px;
  letter-spacing: 0px;
  color: #fff;
}
.connect-btn {
  background-color: rgba(255, 255, 255, 0.08);
  height: 38px;
  padding: 0 24px;
  border-radius: 200px;
  display: flex;
  align-items: center;
  color: #fff;
  cursor: pointer;
}
</style>
