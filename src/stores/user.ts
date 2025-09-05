import { defineStore } from 'pinia'
import { ref, shallowRef } from 'vue'
import { client } from '@/utils/client'
import { useSessionStore } from './session'

export interface VoteInfo {
  readonly total: number
  readonly left: number
}

export const useUserStore = defineStore('user', () => {
  const voteInfo = ref<VoteInfo>({
    total: 3,
    left: 0,
  })

  const reload = async () => {
    if (useSessionStore().isLogin) {
      const result = await client.get<VoteInfo>('/meme/vote/num')
      console.log(result.data)
      voteInfo.value = result.data
      console.log('voteInfo', result.data)
    }
  }
  return { reload, voteInfo }
})
