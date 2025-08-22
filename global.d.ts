interface Provider {
  request: (args: { method: string; params?: any[] }) => Promise<any>
}

interface Window {
  // ... existing code ...

  okxwallet?: {
    isOkxWallet?: boolean
    request: (args: { method: string; params?: any[] }) => Promise<any>
    on: (eventName: string, callback: (payload: any) => void) => void
  }
}
