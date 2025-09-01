/**
 * Meme实体
 */
export interface Meme {
  readonly id: number
  readonly name: string
  readonly symbol: string
  readonly memeDesc: string
  readonly memeUrl: string
  readonly chainId: number
  readonly twitter: string
  readonly website: string
  readonly telegram: string
  readonly vote: number
  readonly creator: string
  readonly myVote: number
  readonly heat: number
  readonly sortNo: number
  readonly statusFlag: number
}
