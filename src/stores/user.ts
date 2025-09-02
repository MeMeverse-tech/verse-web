import { defineStore } from 'pinia'
import { useSessionStore } from './session'

export const useUserStore = defineStore('user', () => {
  const loginStore = useSessionStore()
  return {}
})
