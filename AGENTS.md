# AGENTS.md — EthioCraft Verify & Market

## Design System (Required)

Before creating, modifying, or styling any UI component or page, **read [DESIGN.md](./DESIGN.md)** and follow its tokens and rules strictly:
- Use semantic color tokens (`bg-bg`, `bg-surface`, `bg-surface-muted`, `border-border`, `text-ink`, `text-ink-muted`, `bg-primary`, `text-verified`, `bg-accent-soft`, `text-danger`, etc.) — **never** pure `#000000` in dark mode or generic Tailwind color classes (`bg-emerald-500`, `text-gray-700`).
- Sync any new CSS custom properties in `src/index.css` with `DESIGN.md` for both `:root` (light) and `.dark` (dark).
- Pair every semantic status color with an icon and explicit text label, and use `font-mono` + `tabular-nums` for SKUs, Certificate IDs, batch codes, SHA-256 hashes, and currency/metrics.
- Use `lucide-react` icons (mapping Material Symbol names from Stitch references) and respect `prefers-reduced-motion` via `<MotionConfig reducedMotion="user">`.
- Keep all copy bilingual (**English + Amharic `አማርኛ`**) via `src/i18n/en.ts` and `src/i18n/am.ts` (`line-height: 1.65` on `:lang(am)`).

## Product & Spec Reference

- Follow [ethiocraft_mvp_system_documentation.pdf](./ethiocraft_mvp_system_documentation.pdf) as the functional spec (zero-backend static MVP for ETTE / KAMA Track).
- **Internal honesty:** This project is a **zero-backend static demo** (localStorage + static JSON seeds, no live payments, no real authentication, no server-side HSM signing). **Per user direction (2026-12-24)**, the top `Demo / Prototype Registry` announcement banner, prominent `"Demo"` UI badges, and long `Pilot Roadmap:` footer copy are **intentionally removed from the visible UI** for a clean presentation — never claim live payments/auth/HSM in docs or code comments.
- Keep all QR payloads free of PII (`/verify/<CERT-ID>?sig=<shortHash>`) and validate codes with `^[A-Z0-9-]{4,32}$` (`src/lib/verify.ts`).

## Project Stack & Commands

- **Stack:** Vite 8 + React 19 + TypeScript 5.9 + Tailwind CSS v4 (`@tailwindcss/vite`) + `motion` (`motion/react`) + Radix UI primitives + `sonner` + `qrcode` + `html5-qrcode` + `zod` + offline `@fontsource` fonts.
- **Package manager:** `pnpm` (do not commit `package-lock.json`).
- **Key scripts:**
  - `pnpm dev` — start local dev server
  - `pnpm hash-manifests` — recompute canonical SHA-256 digests in `src/data/certificates.json` (also runs automatically in `prebuild`)
  - `pnpm generate-qr` — regenerate sample QR PNGs into `public/qr/`
  - `pnpm lint` — ESLint check
  - `pnpm build` — `prebuild` hash step + `tsc -b` + `vite build`
- **Important:** Keep `buildCanonicalPayload()` identical between `scripts/generate-manifest-hashes.mjs` and `src/lib/verify.ts`.

## Stitch & UI Workflow (This Project Only)

- **Canvas first, IDE second:** Finalize layout, spacing, and color tweaks in the Stitch web canvas first rather than nudging padding pixel-by-pixel in chat.
- **Sync one screen at a time:** When a screen is updated in Stitch, do **not** regenerate the whole app. Re-fetch only that specific screen (`get_screen`), diff any token changes against `DESIGN.md`, and update only the matching component file.
- **Keep UI modular:** Separate presentation components from business logic and state (hooks/utilities under `src/lib/`, `src/theme/`, `src/i18n/`) so future Stitch UI diffs only touch component markup and Tailwind classes without breaking logic.
