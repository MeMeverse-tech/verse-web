import { BrowserProvider, Contract } from 'ethers'
import type { ProviderType } from './providerType'

export class Eip155Provider implements ProviderType {
  private readonly provider: BrowserProvider

  constructor(walletProvider: any) {
    this.provider = new BrowserProvider(walletProvider)
  }

  async signMessage(message: string): Promise<string> {
    const signer = await this.provider.getSigner()
    return await signer.signMessage(message)
  }

  /**
   * 调用合约方法
   * @param address 合约地址
   * @param methodName 方法名
   * @param args 参数
   * @param abi abi
   * @returns
   */
  async callContract(address: string, methodName: string, args: any[], abi: any[]) {
    const signer = await this.provider.getSigner()
    const contract = new Contract(address, abi, signer)
    // 动态调用方法
    const tx = await contract[methodName](...args)
    // 等待交易确认（可选）
    return await tx.wait()
  }
}
