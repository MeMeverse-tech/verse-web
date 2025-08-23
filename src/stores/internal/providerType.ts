/**
 * 结果
 * @typeparam T 数据类型
 */
export class Result<T> {
  public readonly data: T | null
  public readonly error: string | null

  constructor(data: T | null, error?: any) {
    this.data = data
    if (error) {
      if (typeof error === 'string') {
        this.error = error
      } else {
        this.error = error.reason || error.message || error.error || 'Unknown error'
      }
    } else {
      this.error = null
    }
  }

  public get hasError(): boolean {
    return this.error !== null
  }
}
/**
 * 合约参数
 */
export interface ContractParams {
  /**
   * 合约地址
   */
  readonly address: string
  /**
   * 方法名
   */
  readonly methodName: string
  /**
   * 参数
   */
  readonly args: any[]
  /**
   * abi
   */
  readonly abi: any[]
}
/**
 * 提供程序类型
 */
export interface ProviderType {
  /**
   * 消息签名
   * @param message 消息
   * @returns 签名后的消息
   */
  signMessage(message: string): Promise<string>
  /**
   * 调用合约
   * @param params 合约参数
   * @returns 返回值
   */
  callContract<T>(params: ContractParams): Promise<Result<T>>
}
