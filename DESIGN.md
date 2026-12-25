---
name: "EthioCraft Verify & Market"
description: "Warm Ethiopian Artisan Editorial design system pairing earthy craft warmth with crisp cryptographic verification trust signals."
source: "Stitch — Comprehensive UI/UX Redesign (projects/1493998102380880209) / EthioCraft Verify & Market - Design System (assets/canvas_node_node_12462082400627507688)"
version: 1
---

# EthioCraft Verify & Market — DESIGN.md

## 1. Overview & Design Principles

**Warm Ethiopian Artisan Editorial** — pairing tactile, earthy craft warmth (warm linen, terracotta clay, ochre gold, forest green, and warm espresso darks) with crisp modern verification trust signals (monospace SHA-256 digests, clean passport cards, and high-contrast status pills).

The interface balances a **dual tone**:
- **Marketplace (Storefront):** Boutique gallery warmth, generous whitespace, editorial serif headings, and rich regional craft storytelling.
- **Verification & Digital Authenticity Passports:** Calm cryptographic precision, structured key-value metadata, monospace identifiers, and unmistakable status badges.

Core rules:
- **Transparency First:** Every view maintains a subtle, honest **`Demo / Prototype Registry`** top strip and a **Pilot Roadmap** footer explaining how production upgrades to ETTE API/ERP sync, HSM signing, per-unit scan tracking, tamper-evident seals, and escrow checkout.
- **Bilingual Support (`EN / አማ`):** Seamless switching between English and Amharic (`አማርኛ`), with generous line-height (`1.65`) for Ge'ez script readability.
- **Never pure black:** Use Warm Obsidian (`#141210`) for dark mode canvas — never `#000000`.
- **Semantic tokens only:** Never use generic Tailwind palette classes (`bg-emerald-500`, `text-gray-700`, etc.) in place of design tokens.

---

## 2. Color Palette

### Light & Dark Token Matrix

| Token | Light | Dark | Role / Usage |
| --- | --- | --- | --- |
| `bg` | `#FAF7F2` | `#141210` | Page canvas background (Warm Linen / Warm Obsidian) |
| `surface` | `#FFFFFF` | `#1E1A17` | Cards, drawers, modals, elevated panels (White / Espresso) |
| `surface-muted` | `#F2ECE1` | `#28231E` | Recessed wells, secondary buttons, code/hash boxes (Sand / Dark Clay) |
| `border` | `#E5DCD0` | `#362F28` | `1px` hairline borders and dividers (Stone / Umber) |
| `ink` | `#1F1B18` | `#F5EFE6` | Primary headings and body text (Charcoal / Soft Cream) |
| `ink-muted` | `#665D54` | `#B6ABA0` | Secondary copy, captions, metadata (Warm Slate / Warm Stone) |
| `on-surface` | `#1F1B18` | `#F5EFE6` | Foreground on `surface` |
| `on-surface-muted` | `#1F1B18` | `#F5EFE6` | Foreground on `surface-muted` |
| `primary` | `#B4532A` | `#DF7648` | Primary CTAs, brand mark, active highlights, links (Terracotta / Bright Clay) |
| `primary-hover` | `#9C441F` | `#E8895E` | Hover state for primary actions |
| `on-primary` | `#FFFFFF` | `#141210` | Text/icons on `primary` |
| `verified` | `#1F5E3B` | `#46A873` | Authentic verification accent (Forest Green / Emerald) |
| `verified-soft` | `#E6F2EB` | `#162E22` | Soft background for verified pills & banners |
| `on-verified` | `#FFFFFF` | `#141210` | Text/icons on solid `verified` |
| `on-verified-soft` | `#1F5E3B` | `#46A873` | Text/icons on `verified-soft` |
| `accent` | `#C8922A` | `#E2AE4B` | Demo & artisan highlights (Ochre Gold / Warm Gold) |
| `accent-soft` | `#F9F0DC` | `#302614` | Soft background for demo banners & highlight chips |
| `on-accent` | `#1F1B18` | `#141210` | Text/icons on solid `accent` |
| `on-accent-soft` | `#664810` | `#E2AE4B` | Text/icons on `accent-soft` |
| `danger` | `#A62B2B` | `#E05C5C` | Tampered, mismatch, or unknown error accent (Crimson / Coral) |
| `danger-soft` | `#F9E8E8` | `#331A1A` | Soft background for error/tampered pills & banners |
| `on-danger` | `#FFFFFF` | `#141210` | Text/icons on solid `danger` |
| `on-danger-soft` | `#A62B2B` | `#E05D5D` | Text/icons on `danger-soft` |
| `scrim` | `rgb(31 27 24 / 0.45)` | `rgb(20 18 16 / 0.72)` | Modal & drawer backdrop overlay (Warm Charcoal / Warm Obsidian — never `#000000`) |

> **Source note:** Semantic status colors (`verified`, `accent`, `danger`) must always be paired with their `-soft` tint container and `on-` text role, accompanied by an icon and explicit text label.

```yaml
colors:
  light:
    bg: "#FAF7F2"
    surface: "#FFFFFF"
    surface-muted: "#F2ECE1"
    border: "#E5DCD0"
    ink: "#1F1B18"
    ink-muted: "#665D54"
    on-surface: "#1F1B18"
    on-surface-muted: "#1F1B18"
    primary: "#B4532A"
    primary-hover: "#9C441F"
    on-primary: "#FFFFFF"
    verified: "#1F5E3B"
    verified-soft: "#E6F2EB"
    on-verified: "#FFFFFF"
    on-verified-soft: "#1F5E3B"
    accent: "#C8922A"
    accent-soft: "#F9F0DC"
    on-accent: "#1F1B18"
    on-accent-soft: "#664810"
    danger: "#A62B2B"
    danger-soft: "#F9E8E8"
    on-danger: "#FFFFFF"
    on-danger-soft: "#A62B2B"
    scrim: "rgb(31 27 24 / 0.45)"
  dark:
    bg: "#141210"
    surface: "#1E1A17"
    surface-muted: "#28231E"
    border: "#362F28"
    ink: "#F5EFE6"
    ink-muted: "#B6ABA0"
    on-surface: "#F5EFE6"
    on-surface-muted: "#F5EFE6"
    primary: "#DF7648"
    primary-hover: "#E8895E"
    on-primary: "#141210"
    verified: "#46A873"
    verified-soft: "#162E22"
    on-verified: "#141210"
    on-verified-soft: "#46A873"
    accent: "#E2AE4B"
    accent-soft: "#302614"
    on-accent: "#141210"
    on-accent-soft: "#E2AE4B"
    danger: "#E05C5C"
    danger-soft: "#331A1A"
    on-danger: "#141210"
    on-danger-soft: "#E05D5D"
    scrim: "rgb(20 18 16 / 0.72)"
```

---

## 3. Typography

Three-role typographic hierarchy designed for offline-bundled bilingual rendering (English + Amharic `አማርኛ` via `Noto Sans Ethiopic`):

- **`display` (`Fraunces`):** Expressive editorial serif for hero headlines, page titles, product titles, Authenticity Passport headings, and the brand wordmark.
- **`sans` (`Plus Jakarta Sans`):** Clean geometric sans-serif for paragraphs, navigation, buttons, forms, filters, specs, and cart summaries.
- **`mono` (`JetBrains Mono`):** Technical monospace for SKUs (`ETTE-2026-0001`), Certificate IDs (`CERT-ETTE-0001`), batch codes (`BATCH-TX-09`), SHA-256 digests, and `?sig=` query parameters.

Rules:
- Use `tabular-nums` for all currency, counts, percentages, metrics, timestamps, and table figures.
- Apply `line-height: 1.65` to Amharic (`:lang(am)`) so Ge'ez ascenders and descenders never feel cramped.
- Keep fonts bundled locally via `@fontsource` so live demos remain consistent offline.

### Type Scale

| Token | Font Family | Size | Weight | Line Height | Letter Spacing |
| --- | --- | --- | --- | --- | --- |
| `display-lg` | Fraunces | `48px` | `600` | `54px` | `-0.75px` |
| `display-lg-mobile` | Fraunces | `32px` | `600` | `38px` | `-0.5px` |
| `headline-lg` | Fraunces | `36px` | `600` | `42px` | `-0.5px` |
| `headline-lg-mobile` | Fraunces | `26px` | `600` | `32px` | `-0.25px` |
| `headline-md` | Fraunces | `24px` | `600` | `30px` | `-0.25px` |
| `title-lg` | Fraunces | `20px` | `600` | `26px` | `0px` |
| `title-md` | Plus Jakarta Sans | `16px` | `600` | `24px` | `0px` |
| `body-lg` | Plus Jakarta Sans | `16px` | `400` | `26px` | `0px` |
| `body-md` | Plus Jakarta Sans | `14px` | `400` | `22px` | `0px` |
| `label-lg` | Plus Jakarta Sans | `14px` | `600` | `20px` | `0.1px` |
| `label-sm` | Plus Jakarta Sans | `12px` | `600` | `16px` | `0.25px` |
| `mono-md` | JetBrains Mono | `13px` | `500` | `20px` | `0px` |
| `mono-sm` | JetBrains Mono | `12px` | `500` | `16px` | `0px` |

---

## 4. Layout & Spacing

Mobile-first responsive layout (`360px`–`390px` phone camera scanning → `768px` tablet → `1152px` / `max-w-6xl` desktop gallery) built on a strict `4px` / `8px` spacing scale.

### Spacing Tokens

| Token | Value |
| --- | --- |
| `xs` | `4px` |
| `sm` | `8px` |
| `md` | `16px` |
| `lg` | `24px` |
| `xl` | `32px` |
| `2xl` | `48px` |
| `3xl` | `64px` |

### Shell & Grid Rules
- **Top Strip:** `Demo / Prototype Registry` notice bar above the header.
- **Sticky Header:** Translucent (`backdrop-blur-md`) with brand mark, primary nav (`Catalog`, `Verify`, `QR Cards`), language switcher (`EN / አማ`), theme toggle, and Cart trigger.
- **Main Container:** `max-w-6xl mx-auto px-4 sm:px-6 lg:px-8`.
- **Footer:** Grounded **Pilot Roadmap** footer detailing post-MVP upgrades (ETTE API/ERP integration, HSM signing, scan tracking, escrow).
- **Grid Discipline:** Use CSS Grid for product galleries (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`) and passport metadata (`<dl>`), spacing with `gap-*` rather than child margins.

---

## 5. Elevation, Depth & Shapes

### Elevation & Depth
- Flat tonal layering with crisp `1px` Stone (`#E5DCD0`) or Umber (`#362F28`) hairline borders rather than heavy drop shadows.
- Convey depth by stepping from `bg` (`#FAF7F2` / `#141210`) → elevated `surface` (`#FFFFFF` / `#1E1A17`) → recessed `surface-muted` (`#F2ECE1` / `#28231E`).
- Reserve subtle, warm-tinted ambient shadows strictly for floating overlays (`CartDrawer`, Demo Order modal, and sticky header).

### Corner Radii

| Token | Value | Usage |
| --- | --- | --- |
| `sm` | `8px` | Inputs, badges, icon buttons, code blocks, brand mark |
| `DEFAULT` / `md` | `12px` | Primary/secondary buttons, inline alerts, nested cards |
| `lg` | `16px` | Main product cards, hero containers, Authenticity Passport, QR cards |
| `full` | `9999px` | Status pills (`VERIFIED`, `TAMPERED`), category filter chips |

---

## 6. Motion & Micro-interaction

Two complementary layers, both honoring `prefers-reduced-motion`:
- **CSS micro-transitions (`tw-animate-css`):** Snappy `100ms–150ms` feedback on buttons, chips, and Radix overlays.
- **Choreographed UI motion (`motion/react`):** Subtle fade + `12–16px` vertical lift on route entry, staggered product grid reveal, smooth spring slide for `CartDrawer`, and a tactile **seal stamp-in** reveal on the Digital Authenticity Passport.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

---

## 7. Component Rules

Extracted from the Stitch Design System sticker sheets. Note: Stitch previews render Material Symbols icons; in this React codebase, map each icon to its `lucide-react` equivalent with matching sizes (`14px` badges, `16–18px` buttons/inputs, `20px` headers/cards, `32px` empty media states).

### Badge
- **Status Pills** (`badge-verified`, `badge-demo`, `badge-danger`): `inline-flex items-center gap-xs px-md py-xs rounded-full`, `label-sm`, `role="status"`, always pairing a `14px` icon + explicit label (`CheckCircle2`, `Info`, `ShieldAlert`) over matching `-soft` background and `on-*-soft` text.
- **Numeric Badge** (`badge-numeric`): `min-w-[20px] h-5 px-xs rounded-full`, `bg-primary text-on-primary`, `label-sm tabular-nums` (used for cart counts).

### Banner
- **Demo Notice** (`banner-demo`): Full-width `px-md py-sm rounded-md`, `bg-accent-soft text-on-accent-soft border border-border`, centered `16px` icon + `label-sm` copy: *"Demo / Prototype Registry — Static SHA-256 verification & simulated cart inquiry (no live charge)"*.
- **Success & Error Banners** (`banner-success`, `banner-error`): Full-width `p-md rounded-md` with matching `-soft` tint, `on-*-soft` ink, `1px` border, `role="region"`, `20px` leading icon (`ShieldCheck` / `ShieldX`), `title-md` heading, and `body-md` message.

### Button
- **Primary** (`button-primary`): `px-lg py-sm rounded-md`, `bg-primary hover:bg-primary-hover text-on-primary`, `label-lg`, `120ms ease-out` transition, visible `2px` primary focus ring.
- **Secondary** (`button-secondary`): `px-lg py-sm rounded-md`, `bg-surface-muted hover:bg-border text-on-surface-muted border border-border`, `label-lg`.
- **Disabled** (`button-primary-disabled`): `opacity-50 cursor-not-allowed`.
- **Icon Button** (`button-icon`): `w-10 h-10 rounded-sm bg-surface border border-border text-ink hover:bg-surface-muted`, mandatory `aria-label`, `20px` icon.
- **With Icon** (`button-with-icon`): Primary layout with `gap-sm` and `18px` leading icon (`QrCode` / `ScanLine`).

### Card
- **Elevated Card** (`card-elevated`): `bg-surface border border-border rounded-lg p-lg flex flex-col gap-sm`, header row with `title-lg` + `20px` semantic icon, `body-md` muted description.
- **Action / Product Card** (`card-action`): `bg-surface border border-border rounded-lg overflow-hidden flex flex-col h-full`, top `aspect-[4/3] bg-surface-muted` media frame, `p-md` body with `title-lg` title, `body-md` muted origin/category (`Amhara (Gondar) • Textiles`), `label-lg tabular-nums` price (`$85`), `mono-sm` Certificate ID (`CERT-ETTE-0001`), and bottom-aligned (`mt-auto`) full-width primary action button (`Add to Bag`).
- **Interactive Card** (`card-interactive`): Anchor/link card styled like Elevated Card with `hover:border-primary`, trailing `20px` arrow icon (`ArrowRight`), and visible focus ring.

### Input Field
- **Text / Certificate Code** (`input-field-text`): Labelled `<label>` stack with `label-lg` label, `w-full px-md py-sm rounded-sm bg-surface border border-border text-ink placeholder:text-ink-muted font-mono text-mono-md`, `focus:ring-2 focus:ring-primary`, linked via `aria-describedby` to a `body-md` muted helper hint (*"Enter 4–32 uppercase letters, numbers, or hyphens."*).
- **With Icon / Search** (`input-field-icon`): Same base input with `font-body text-body-md`, `pl-10 pr-md`, and a `18px` `pointer-events-none` leading `Search` icon at `left-3`.

---

## 8. Voice, Content & Do/Don'ts

- **Tone:** Warm, grounded, and transparent — celebrating Ethiopian artisan cooperatives without marketing buzzwords, and explaining cryptographic verification in plain, reassuring language.
- **Labels:** Action-oriented verb phrases (`Verify Authenticity`, `Add to Bag`, `Scan QR Code`, `Submit Demo Inquiry`, `Print QR Sheet`).
- **Demo Clarity:** Never imply live payment or production HSM signing. Always label checkout as **`Demo Order (No Charge)`** and verification as **`Demo / Prototype Registry`**.
- **Do:**
  - Pair every status color with an icon and clear text label.
  - Use `font-mono` and `tabular-nums` for all SKU, Certificate ID, batch, and SHA-256 values.
  - Use `on-*-soft` foreground colors inside `-soft` containers for strong contrast.
- **Don't:**
  - Use pure `#000000` in dark mode or generic Tailwind palette classes (`bg-emerald-500`, `text-gray-700`).
  - Crowd product cards with secondary metadata — keep them focused on photo, title, origin, price, certificate ID, and primary action.

---

## 9. Stitch Reference Screens

Project: **Comprehensive UI/UX Redesign** (`projects/1493998102380880209`)
- **Design System:** `EthioCraft Verify & Market - Design System` (`assets/canvas_node_node_12462082400627507688`)
- **Landing Page (Desktop):** `screens/node_14160582478247061556` (`1280×1832`)
- **Landing Page (Mobile):** `screens/node_17560885705131505415` (`390×2038`)
