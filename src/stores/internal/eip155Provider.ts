import { BrowserProvider, Contract } from 'ethers'
import type { ProviderType, ContractParams } from './providerType'

export class Eip155Provider implements ProviderType {
  private readonly provider: BrowserProvider

  constructor(walletProvider: any) {
    this.provider = new BrowserProvider(walletProvider)
  }

  async signMessage(message: string): Promise<string> {
    const signer = await this.provider.getSigner()
    return await signer.signMessage(message)
  }

  private isValidContract = async (address: string) => {
    const code = await this.provider.getCode(address)
    return code !== '0x' && code.length > 2
  }

  /**
   * 调用合约方法
   * @param address 合约地址
   * @param methodName 方法名
   * @param args 参数
   * @param abi abi
   * @returns 调用结果
   */
  async callContract(params: ContractParams): Promise<any> {
    console.log('调用合约')
    if (!(await this.isValidContract(params.address))) {
      throw new Error('无效合约地址')
    }
    const signer = await this.provider.getSigner()
    const contract = new Contract(params.address, params.abi, signer)
    // 动态调用方法
    return contract[params.methodName](...params.args)
  }
}
