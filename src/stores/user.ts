import { defineStore } from 'pinia'
import { useLoginStore } from './login'

export const useUserStore = defineStore('user', () => {
  const loginStore = useLoginStore()
  return {}
})
