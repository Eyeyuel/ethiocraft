import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const productsPath = path.join(rootDir, 'src/data/products.json');
const certificatesPath = path.join(rootDir, 'src/data/certificates.json');

/**
 * Keep strictly in sync with `buildCanonicalPayload` in `src/lib/verify.ts`.
 */
function buildCanonicalPayload(certificateId, cert, product) {
  return JSON.stringify({
    certificateId,
    productId: cert.productId,
    issuer: cert.issuer,
    issuedAt: cert.issuedAt,
    status: cert.status,
    batchCode: cert.batchCode,
    product: product
      ? {
          id: product.id,
          slug: product.slug,
          title: product.title,
          originRegion: product.originRegion,
          artisanGroup: product.artisanGroup,
        }
      : null,
  });
}

async function main() {
  const products = JSON.parse(await fs.readFile(productsPath, 'utf8'));
  const certificates = JSON.parse(await fs.readFile(certificatesPath, 'utf8'));
  const productById = new Map(products.map((p) => [p.id, p]));

  let count = 0;
  for (const [certificateId, cert] of Object.entries(certificates)) {
    const product = productById.get(cert.productId);
    const payload = buildCanonicalPayload(certificateId, cert, product);
    const digest = crypto.createHash('sha256').update(payload, 'utf8').digest('hex');
    cert.payloadSha256 = digest;
    count += 1;
  }

  await fs.writeFile(
    certificatesPath,
    `${JSON.stringify(certificates, null, 2)}\n`,
    'utf8',
  );
  console.log(`[hash-manifests] Updated SHA-256 digests for ${count} certificate(s).`);
}

main().catch((err) => {
  console.error('[hash-manifests] Failed:', err);
  process.exit(1);
});
