<template>
  <slot :connect="connect"></slot>
</template>

<script setup lang="ts">
import { useWalletStore } from '@/stores/wallet'

const walletStore = useWalletStore()

const connect = () => {
  walletStore.open()
}
</script>
