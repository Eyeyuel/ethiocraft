# EthioCraft Verify & Market

Zero-backend static e-commerce showcase and QR authenticity verification MVP for Ethiopian handmade crafts (**Target Partner: ETTE — KAMA Track**).

> **Demo / Prototype Registry:** No backend, live payments, real authentication, or server-side HSM signing. All verification runs deterministically in the browser against static JSON manifests and SHA-256 digests, and checkout is simulated locally (`Demo Order — No Charge`).

## Quick Start

Requires **Node.js 20+** and **`pnpm`**.

```bash
pnpm install
pnpm dev
```

## Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start local Vite dev server |
| `pnpm hash-manifests` | Recompute canonical SHA-256 `payloadSha256` digests in `src/data/certificates.json` |
| `pnpm generate-qr` | Generate sample QR PNGs into `public/qr/` (`QR_BASE_URL=https://your-domain.app pnpm generate-qr`) |
| `pnpm lint` | Run ESLint across `src/` and `scripts/` |
| `pnpm build` | Run `prebuild` hash step, TypeScript check (`tsc -b`), and production Vite build |
| `pnpm preview` | Serve `dist/` locally for smoke testing |

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Landing page, hero quick lookup, how verification works, featured crafts |
| `/catalog` | Searchable, filterable, sortable catalog with URL-synced filters |
| `/products/:slug` | Gallery, bilingual story & specifications tabs, mini passport, verify CTA |
| `/cart` | Full `localStorage` bag summary, `Demo Order (No Charge)` modal & confirmation |
| `/verify` | Camera QR scan (`html5-qrcode`), QR image upload fallback, manual code entry, 3 demo presets |
| `/verify/:code` | Digital Authenticity Passport (`verified`, `verified_no_sig`, `mismatch`, `unknown`, `invalid_format`) |
| `/qr-cards` | Printable cut-ready demo sheet (4 valid + 2 test cards using active `window.location.origin`) |

## Static Deployment

Ready for zero-config static hosting:
- **Vercel:** [vercel.json](./vercel.json) rewrites all routes to `/index.html`
- **Netlify:** [public/_redirects](./public/_redirects) provides SPA fallback so direct `/verify/:code` links never 404

## Live Demo Checklist (PDF Section 7)

- Print **3–5 QR cards** from `/qr-cards` (or scan straight from screen).
- Record a short **video fallback** showing a verified scan in case lighting or venue Wi-Fi interferes.
- Deploy to **HTTPS** (Vercel/Netlify) or run on `localhost` for live phone camera scanning (browsers block camera access over plain `http://` LAN IPs).
- Confirm submitting the demo inquiry resets `localStorage` cart and displays **`Demo Order (No Charge)`**.
- Keep the **`Demo / Prototype Registry`** strip and **`Pilot Roadmap`** footer visible during demos.

## Key References

- [DESIGN.md](./DESIGN.md) — color tokens, typography (`Fraunces`, `Plus Jakarta Sans`, `JetBrains Mono`, `Noto Sans Ethiopic`), spacing, and component rules
- [AGENTS.md](./AGENTS.md) — project conventions and Stitch one-screen-at-a-time workflow
- [ethiocraft_mvp_system_documentation.pdf](./ethiocraft_mvp_system_documentation.pdf) — functional MVP specification
