import type { ContractParams, ProviderType, Result } from './providerType'

interface SolanaAdapter {
  signMessage(message: Uint8Array): Promise<string>
}

export class SolanaProvider implements ProviderType {
  private readonly provider: SolanaAdapter
  constructor(walletProvider: SolanaAdapter) {
    this.provider = walletProvider
  }
  signMessage(message: string): Promise<string> {
    return this.provider.signMessage(new TextEncoder().encode(message))
  }
  callContract<T>(params: ContractParams): Promise<Result<T>> {
    throw new Error('Method not implemented.')
  }
}
