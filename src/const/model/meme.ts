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

export interface MemeDetail extends Meme {
  readonly id: number
  readonly deleted: boolean
  readonly createTime: number
  readonly updateTime: number
  readonly name: string
  readonly symbol: string
  readonly memeDesc: string
  readonly memeUrl: string
  readonly chainId: number
  readonly twitter: string
  readonly website: string
  readonly telegram: string
  readonly vote: number
  readonly version: number
  readonly creator: string
  readonly memeAddress: string
  readonly showFlag: number
  readonly statusFlag: number
  readonly tokenStatus: number
  readonly tag: string
  readonly subjectStatus: number
  readonly heatUrl: string
}

export interface FilterOptions {
  sortBy: number
  tag?: string
  tradeFlag?: number
  search?: string
}

export interface Pagination {
  page: number
  limit: number
}

export interface MemeListParams extends Pagination, FilterOptions {}
