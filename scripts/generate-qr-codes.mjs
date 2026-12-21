import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import QRCode from 'qrcode';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const certificatesPath = path.join(rootDir, 'src/data/certificates.json');
const outDir = path.join(rootDir, 'public/qr');
const SHORT_HASH_LENGTH = 12;

const baseUrl = (process.env.QR_BASE_URL || 'https://ethiocraft-demo.vercel.app').replace(
  /\/+$/,
  '',
);

async function main() {
  const certificates = JSON.parse(await fs.readFile(certificatesPath, 'utf8'));
  await fs.mkdir(outDir, { recursive: true });

  let count = 0;
  for (const [certificateId, cert] of Object.entries(certificates)) {
    if (!cert.payloadSha256 || cert.payloadSha256.startsWith('REPLACE_')) {
      console.warn(
        `[generate-qr] Skipping ${certificateId}: run "pnpm hash-manifests" first.`,
      );
      continue;
    }

    const shortHash = cert.payloadSha256.slice(0, SHORT_HASH_LENGTH).toLowerCase();
    const verifyUrl = `${baseUrl}/verify/${certificateId}?sig=${shortHash}`;
    const filePath = path.join(outDir, `${certificateId}.png`);

    await QRCode.toFile(filePath, verifyUrl, {
      type: 'png',
      width: 512,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#1F1B18',
        light: '#FFFFFF',
      },
    });
    count += 1;
    console.log(`[generate-qr] ${certificateId} -> ${path.relative(rootDir, filePath)}`);
  }

  console.log(`[generate-qr] Generated ${count} QR code PNG(s).`);
}

main().catch((err) => {
  console.error('[generate-qr] Failed:', err);
  process.exit(1);
});
