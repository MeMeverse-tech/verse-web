/**
 * 合约参数
 */
export interface ContractParams {
  readonly address: string
  readonly methodName: string
  readonly args: any[]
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
  callContract(params: ContractParams): Promise<{}>
}
