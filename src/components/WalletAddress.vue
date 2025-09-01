<template>
  <div v-if="current?.user">
    {{ truncateInMiddle(current?.user?.address, 4) }}
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useSessionStore } from '@/stores/session'
import { truncateInMiddle } from '@/utils/string'
import { useWalletStore } from '@/stores/wallet'

const loginStore = useSessionStore()
const { current } = storeToRefs(loginStore)

const wallet = useWalletStore()

const onClick = () => {
  //wallet.open()
}
</script>
