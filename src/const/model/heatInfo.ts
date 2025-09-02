export interface HeatInfo {
  readonly id: number
  readonly deleted: boolean
  readonly createTime: number
  readonly updateTime: number
  readonly userId: number
  readonly memeId: number
  readonly nickName: string
  readonly headImage: string
  readonly account: string
  readonly content: string
  readonly baseUrl: string
  readonly publishTime: number
  readonly imageList: string
  readonly heat: number
  readonly preDiscuss: string
  readonly contentMd5: string
}
