<template>
  <div v-if="current?.user">
    <slot :address="address"> {{ address }} </slot>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useSessionStore } from '@/stores/session'
import { truncateInMiddle } from '@/utils/string'
import { useWalletStore } from '@/stores/wallet'
import { computed } from 'vue'

const loginStore = useSessionStore()
const { current } = storeToRefs(loginStore)

const address = computed(() => {
  return truncateInMiddle(loginStore.current?.user?.address ?? '', 4)
})

const wallet = useWalletStore()

const onClick = () => {
  //wallet.open()
}
</script>
