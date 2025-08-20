export interface ProviderType {
  signMessage: (message: string) => Promise<string>
}
