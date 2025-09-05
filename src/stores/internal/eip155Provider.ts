import { BrowserProvider, Contract } from 'ethers'
import { type ProviderType, type ContractParams, Result } from './providerType'

export class Eip155Provider implements ProviderType {
  private readonly provider: BrowserProvider

  constructor(walletProvider: any) {
    this.provider = new BrowserProvider(walletProvider)
  }

  async signMessage(message: string): Promise<string> {
    const signer = await this.provider.getSigner()
    return signer.signMessage(message)
  }

  async getBalance(address: string): Promise<Result<bigint>> {
    return new Result(await this.provider.getBalance(address), null)
  }

  async callContract<T>(params: ContractParams): Promise<Result<T>> {
    const code = await this.provider.getCode(params.address)
    console.log('aaa')
    if (code !== '0x' && code.length > 2) {
      const signer = await this.provider.getSigner()
      const contract = new Contract(params.address, params.abi, signer)
      // 动态调用方法
      try {
        return new Result<T>(await contract[params.methodName]?.(...params.args), null)
      } catch (error) {
        return new Result<T>(null, error)
      }
    } else {
      return new Result<T>(null, '无效合约地址')
    }
  }
}
