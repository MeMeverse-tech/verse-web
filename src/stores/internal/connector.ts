import { defineStore } from 'pinia'
import { computed } from 'vue'

export const useConnectorStore = defineStore('connector', () => {
  const isOkxIntalll = computed(() => window.okxwallet)

  return {}
})
