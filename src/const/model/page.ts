export type PageRequest<T = {}> = T & {
  readonly page: number
  readonly limit: number
}

export interface PageResponse<T> {
  readonly pageNo: number
  readonly pageSize: number
  readonly total: number
  readonly pages: number
  list: T[]
}
