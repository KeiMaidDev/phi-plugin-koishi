import 'koishi'

declare module 'koishi' {
  interface Monetary {
    gain(userId: string | number, amount: number, currency?: string, reason?: string): Promise<unknown>
    cost(userId: string | number, amount: number, currency?: string, reason?: string): Promise<unknown>
  }

  interface Context {
    monetary: Monetary
    qrcode: Qrcode
  }

  interface Qrcode {
    generateQRCode(text: string, options?: QrcodeOptions): Promise<string>
  }

  interface QrcodeOptions {
    margin?: number
    scale?: number
    width?: number
    dark?: string
    light?: string
  }

  interface Tables {
    monetary: {
      uid: string | number
      currency: string
      value: number
    }
  }
}
