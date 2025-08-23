import { BrowserProvider, Contract } from 'ethers'
import { type ProviderType, type ContractParams, Result } from './providerType'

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
  async callContract<T>(params: ContractParams): Promise<Result<T>> {
    if (!(await this.isValidContract(params.address))) {
      return new Result<T>(null, '无效合约地址')
    }
    const signer = await this.provider.getSigner()
    const contract = new Contract(params.address, params.abi, signer)
    // 动态调用方法
    try {
      return new Result<T>(await contract[params.methodName](...params.args), null)
    } catch (error) {
      return new Result<T>(null, error)
    }
  }
}
