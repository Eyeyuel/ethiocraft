import QRCode from 'qrcode';

export async function generateQrDataUrl(payload: string, width = 320): Promise<string> {
  return QRCode.toDataURL(payload, {
    width,
    margin: 2,
    errorCorrectionLevel: 'M',
    color: {
      dark: '#1F1B18',
      light: '#FFFFFF',
    },
  });
}

export function getRuntimeBaseUrl(): string {
  if (typeof window !== 'undefined' && window.location.origin) {
    return window.location.origin.replace(/\/+$/, '');
  }
  return 'https://ethiocraft-demo.vercel.app';
}
