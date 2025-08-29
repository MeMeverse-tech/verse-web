import { defineStore } from 'pinia'
import { useLoginStore } from './session'

export const useUserStore = defineStore('user', () => {
  const loginStore = useLoginStore()
  return {}
})
