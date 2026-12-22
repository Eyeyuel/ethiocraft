# EthioCraft Verify & Market — Demo V2 Plan (Seller-First Upgrade)

> **Status:** Planning only — **no React code changes** until Stitch designs are reviewed and approved.  
> **Scope:** Zero-backend static demo using **`localStorage` + static JSON seeds** (no real backend, database, real authentication, or live payments).  
> **Design Workflow:** **Stitch first, IDE second** (per [AGENTS.md](./AGENTS.md) and [DESIGN.md](./DESIGN.md)).

---

## 1. Purpose & Core Story

Upgrade the existing V1 buyer storefront + QR verification MVP ([ethiocraft_mvp_system_documentation.pdf](./ethiocraft_mvp_system_documentation.pdf)) into a **connected, end-to-end two-sided marketplace demo** showcasing how a real Ethiopian artisan/producer uses the platform from start to finish — **starting with the Seller side first**:

```mermaid
flowchart LR
  S1["Seller Signs Up / Logs In<br/>(/signup, /login)"] --> S2["Seller Dashboard (/seller)<br/>Add Product + Shop Profile"]
  S2 --> S3["Auto-issued Mock ETTE Tag<br/>SKU + Cert ID + Signed QR"]
  S3 --> S4["Public Storefront<br/>(/sellers/:slug) & /catalog"]
  S4 --> B1["Buyer Browses & Orders<br/>(/cart -> Demo Order)"]
  B1 --> S5["Seller Sees Order<br/>Prints QR Tag & Marks Shipped"]
  S5 --> B2["Buyer Scans Attached QR<br/>(/verify/:code)"]
  B2 --> B3["Matches Photo, Specs & Order<br/>Confirms Authentic & Received"]
```

### Key Decisions Locked In
1. **Build one user at a time — Seller first.** The Seller creates the products, storefronts, and shipping QR tags that power the Buyer flow.
2. **Skip `/verifier` (ETTE admin approval) for now.** Seller-created items receive a mock **`ETTE Verified (Demo)`** certificate immediately upon creation. *(Real verifier-gated approval is kept on the roadmap for later.)*
3. **All demo state lives in `localStorage`.** Static `products.json` and `certificates.json` remain the untouched baseline seed; new users, seller profiles, custom products, certificates, and demo orders layer cleanly on top.
4. **Honest demo labeling.** Never imply real authentication or payment processing:
   - Auth forms display **`Demo Account — Stored in Browser Only`**.
   - Checkout continues to display **`Demo Order (No Charge)`**.
   - Footer/account menu includes a **`Reset Demo Data`** control for clean presentation reruns.
5. **Bilingual & Theme parity.** Every new screen/component supports **English + Amharic (`አማርኛ`)**, **Light + Dark** semantic `DESIGN.md` tokens, and `lucide-react` icons.

---

## 2. New Routes Overview

### Milestone 1 — Auth & Seller Side *(Primary Focus)*

| Route | Access | Purpose |
| --- | --- | --- |
| `/login` | Public | Realistic email/password login (localStorage lookup) + optional *"Fill demo Seller / Buyer"* prefill links |
| `/signup` | Public | Create a demo account as **Seller / Crafter** or **Buyer**, including studio/cooperative name when Seller is selected |
| `/sellers/:slug` | Public | Dedicated artisan/cooperative storefront showcasing banner, region, story, verified badge, and **all crafts from that seller** |
| `/seller` | Seller role *(demo guard)* | **Seller Dashboard** with 4 tabs: `Overview`, `My Products`, `Orders & QR Tags`, and `Shop Profile` |

### Milestone 2 — Buyer Upgrade *(Follow-up After Seller Is Approved & Built)*

| Route | Access | Purpose |
| --- | --- | --- |
| `/orders` | Buyer role *(demo guard)* | Track demo orders (`Ordered` → `Tag Attached & Shipped` → `Verified & Received`) and launch QR scan/verification for each order |
| `/verify/:code` *(update)* | Public | Connect `Confirm Receipt / Claim Piece` directly to the buyer's matching demo order so confirming updates both Buyer & Seller dashboards |

### Existing Routes Kept Intact
`/`, `/catalog`, `/products/:slug`, `/cart`, `/verify`, `/verify/:code`, `/qr-cards` *(relabeled subtly as **Demo QR & Fraud Test Sheet** so presenters can keep testing valid, tampered, and fake codes)*.

---

## 3. Data Model & `localStorage` Layer

All demo data persists cleanly under namespaced keys so **`Reset Demo Data`** wipes everything back to the original seeded state in one click.

| `localStorage` Key | Contents |
| --- | --- |
| `ethiocraft-users` | Array of registered `DemoUser` accounts (seeded + user-created) |
| `ethiocraft-session` | Currently signed-in `{ userId, signedInAt }` or `null` |
| `ethiocraft-sellers` | Seller profiles (`SellerProfile[]`) keyed by `slug` |
| `ethiocraft-custom-products` | Products created or edited by sellers (merged over `src/data/products.json`) |
| `ethiocraft-custom-certs` | Mock ETTE certificates issued for seller-created products (merged over `src/data/certificates.json`) |
| `ethiocraft-orders` | Demo orders created from checkout (seeded sample order + new orders) |

### Planned TypeScript Schemas (`src/types/demo.ts`)

```ts
export type DemoRole = 'seller' | 'buyer';

export interface DemoUser {
  id: string;
  fullName: string;
  email: string;
  /** Demo-only plain/obfuscated password string — NEVER used in real auth */
  demoPassword: string;
  role: DemoRole;
  sellerSlug?: string;
  createdAt: string;
}

export interface SellerProfile {
  slug: string;
  ownerUserId: string;
  shopName: string;
  shopNameAm?: string;
  region: string;
  regionAm?: string;
  story: string;
  storyAm?: string;
  bannerImage: string;
  joinedAt: string;
  verifiedDemo: boolean;
}

export type OrderStatus =
  | 'ordered'             // Buyer submitted demo order
  | 'shipped_with_tag'    // Seller printed/attached QR tag & shipped
  | 'verified_received';  // Buyer scanned QR & confirmed authentic receipt

export interface DemoOrderItem {
  productId: string;
  sellerSlug: string;
  certificateId: string;
  title: string;
  unitPriceUsd: number;
  quantity: number;
}

export interface DemoOrder {
  referenceId: string;       // e.g. DEMO-ORD-2026-0412
  buyerUserId?: string;
  customerName: string;
  customerEmail: string;
  cityRegion: string;
  note?: string;
  items: DemoOrderItem[];
  subtotalUsd: number;
  status: OrderStatus;
  createdAt: string;
  shippedAt?: string;
  verifiedAt?: string;
}
```

### Seeded Demo Accounts (Pre-loaded on First Visit)

| Role | Display Name | Email | Demo Password | Linked Storefront |
| --- | --- | --- | --- | --- |
| **Seller** | Lake Tana Weavers Cooperative | `seller@ethiocraft.demo` | `demo1234` | `/sellers/lake-tana-weavers` |
| **Buyer** | Abebe Kebede | `buyer@ethiocraft.demo` | `demo1234` | — |

*(Existing 6 static crafts from `src/data/products.json` are mapped cleanly to seeded seller profiles — e.g. `Lake Tana Weavers Cooperative`, `Gibe Valley Potters Collective`, `Lasta Heritage Silversmiths`, `Jugol Women's Basketry Guild`, `Rift Valley Leatherworks Studio`, `Awasa Highland Woodcarvers` — so clicking any seller name on any existing product opens a real storefront right away!)*

> [!NOTE]
> **Security / Honesty Guardrail:** On `/login` and `/signup`, always label accounts as **`Demo Account — Local Browser Storage Only`** and never store real personal passwords.

---

## 4. Seller-Side Detailed Feature Breakdown

### 4.1 Auth Pages (`/login` & `/signup`)

**Goals:** Look realistic and polished while keeping live demos effortless.

- **Split Editorial Layout (Desktop) / Stacked Card (Mobile):**
  - Left/Top visual panel featuring `hero_artisan_loom.jpg`, EthioCraft wordmark, and 3 crisp trust highlights (*List finished crafts*, *Attach unique QR tags*, *Verify on delivery*).
  - Right/Main clean form card with **`Demo Account — Browser Only`** badge.
- **`/login` Form:**
  - Email input, Password input with **show/hide eye toggle**, Zod validation, clear inline errors (*"No demo account found for that email"*, *"Incorrect password"*).
  - Redirects Seller → `/seller`, Buyer → `/catalog` (or `?next=` param if redirected from a guarded page).
  - Subtle bottom helper row: **`Quick fill:`** *"Demo Seller"* | *"Demo Buyer"* chips (prefills the form in 1 click without bypassing the button so presenters can still show the real login interaction!).
- **`/signup` Form:**
  - Account role toggle cards: **`I'm a Seller / Crafter`** vs. **`I'm a Buyer`**.
  - Common fields: Full Name, Email, Password (min 6 chars), Confirm Password.
  - Extra fields shown when **Seller** is selected: Studio / Cooperative Name, Region (dropdown of Ethiopian regions), short tagline/story.
  - Creates both the `DemoUser` and (if Seller) a `SellerProfile` with auto-slugified URL (`/sellers/<slug>`), signs them in, and redirects straight to `/seller`.
- **Header Account Menu (`SiteChrome.tsx`):**
  - When signed out: **`Sign In`** button (`LogIn` icon) alongside EN/አማ, theme toggle, and Bag.
  - When signed in: avatar initials + name dropdown (`My Seller Dashboard` + `My Storefront` for sellers, `My Orders` for buyers, `Reset Demo Data`, and `Sign Out`).

---

### 4.2 Seller Dashboard (`/seller`)

**Protected demo route:**
- If signed out → redirects to `/login?next=/seller`.
- If signed in as Buyer → shows friendly `EmptyState` card explaining *"This workspace is for Seller accounts"* with button to switch/sign up as Seller.

**Layout:** Clean left sidebar rail on Desktop (horizontal scrollable tabs on Mobile) with Shop badge + **`View My Storefront`** external link (`/sellers/:slug`) and 4 focused tabs:

#### Tab 1 — `Overview`
- **4 KPI Cards** (`tabular-nums`):
  1. **Listed Products** (count of this seller's crafts)
  2. **In Stock** (active purchasable count)
  3. **Orders to Ship** (`status === 'ordered'`)
  4. **Verified Deliveries** (`status === 'verified_received'`)
- **Quick Actions:** **`+ Add New Product`**, **`View Storefront`**, **`Print QR Tags`**.
- **Recent Orders preview list** (latest 3 orders touching this seller's items with status pills: `New Order`, `Shipped with QR`, `Verified`).

#### Tab 2 — `My Products`
- **Header bar:** Search input + Stock filter + primary **`+ Add New Product`** button.
- **Product List / Table:** Thumbnail, localized Title, monospace `SKU` & `CERT-ID`, Price (`$XX`), Stock toggle (`In Stock` / `Out of Stock`), quick actions: **`View QR Tag`**, **`Edit`**, **`Delete`** (with confirmation modal).
- **`Add / Edit Product` Modal or Drawer Form (Zod-validated):**
  - Title (English, required) & Title (Amharic, optional)
  - Category (dropdown: `Textiles`, `Pottery`, `Metalwork`, `Basketry`, `Leather`, `Woodwork`)
  - Origin Region & Price (`USD`) & In Stock switch
  - Materials (comma-separated chips)
  - Description & Artisan Story (optional)
  - Specifications (`Dimensions`, `Weight`, `Technique`, `Care`)
  - **Image Picker:** Upload local image (read as compressed Data URL for `localStorage` safety — warn/resize if > 400 KB) **OR** pick from the 7 bundled craft photos for instant demos.
- **On Save (Auto-Issue Mock ETTE Tag):**
  - Auto-generates unique SKU (e.g., `ETTE-2026-0007`) and Cert ID (`CERT-ETTE-0007`).
  - Computes real canonical **`payloadSha256`** in the browser via existing `buildCanonicalPayload()` + `sha256Hex()` in `src/lib/verify.ts`!
  - Saves product + certificate into `localStorage` so it **immediately appears** in `/catalog`, `/sellers/:slug`, and passes real SHA-256 verification on `/verify/:code`!

#### Tab 3 — `Orders & QR Tags`
- Shows all `DemoOrder`s containing at least one item from this seller.
- Each Order Card displays:
  - Order Ref (`DEMO-ORD-2026-XXXX`), Buyer name & city/region, Order date, Status pill (`Ordered` / `Tag Attached & Shipped` / `Verified & Received`)
  - Line items with thumbnail, quantity, subtotal, and **`CERT-ETTE-XXXX`**
  - **`Print / View QR Tag`** button → opens a clean **Shipping Tag Modal** showing a printable cut-out tag (Shop Name, Order Ref, Cert ID, SKU, Item Photo mini-thumb, scannable QR generated with `window.location.origin`, *"Attach to finished item before shipping"*, `Print Tag` + `Download PNG`).
  - **`Mark Tag Attached & Shipped`** primary action (moves order to `shipped_with_tag`, records `shippedAt`, fires toast notification).
- *Note: When no real buyer orders exist yet for a newly signed-up seller, shows a helpful empty state with a link to preview a sample seeded order or test buying from `/catalog`.*

#### Tab 4 — `Shop Profile`
- Editable form powering `/sellers/:slug`:
  - Shop / Cooperative Name (EN & optional AM)
  - Origin Region
  - Artisan Story / Bio (EN & optional AM)
  - Banner image picker (upload local or pick preset)
  - Read-only public storefront URL with **Copy Link** & **`Open Storefront`** buttons.

---

### 4.3 Public Seller Storefront (`/sellers/:slug`)

**Accessible from:** Product cards (origin/cooperative link), Product Detail page, Authenticity Passport page, and Seller Dashboard (`View My Storefront`).

- **Storefront Hero Banner:** Full-width rounded editorial banner photo, overlapping shop avatar/emblem, **`Verified Seller (Demo)`** badge, cooperative name (`Fraunces`), region + join year, item count, and short artisan story.
- **Shop Crafts Grid:** Reuses existing `ProductCard` (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`) showing **only crafts belonging to this seller** (both seeded static crafts + any crafts created in `/seller`!), with a category chip filter if the seller has >1 category.
- **Not Found State:** Clean `EmptyState` if `:slug` does not match any seeded or created seller profile.

---

## 5. Minimal Integration Points in Existing App

| Existing File | Planned Change (During Build Phase Only) |
| --- | --- |
| `src/lib/catalog.ts` | Merge static `products.json` + `localStorage` custom products; add `getProductsBySeller(slug)` and `getSellerBySlug(slug)` |
| `src/lib/verify.ts` | Look up certificates across both static `certificates.json` **and** `localStorage` custom certificates |
| `src/components/SiteChrome.tsx` | Add `Sign In` / Account Menu (`DropdownMenu`) on desktop & mobile header + `Reset Demo Data` action |
| `src/components/ProductCard.tsx` | Optionally link cooperative/origin subtitle to `/sellers/:slug` |
| `src/pages/ProductDetailPage.tsx` | Link cooperative name to `/sellers/:slug` |
| `src/pages/PassportPage.tsx` | Link artisan group to `/sellers/:slug` *(and in Milestone 2: link receipt confirmation to matching `DemoOrder`)* |
| `src/components/cart/DemoInquiryModal.tsx` | Save submitted demo inquiry into `ethiocraft-orders` so it appears immediately inside the Seller's **`Orders & QR Tags`** tab |

---

## 6. Stitch-First Design Checklist *(Do Before Coding!)*

Per [AGENTS.md](./AGENTS.md), we design all new screens in your Stitch project (**Comprehensive UI/UX Redesign**, `projects/1493998102380880209`) reusing `DESIGN.md` first — **zero React code until you inspect and approve them**:

| Screen | Desktop (`1280px`) | Mobile (`390px`) |
| --- | :---: | :---: |
| **Login (`/login`)** | ☐ | ☐ |
| **Sign Up (`/signup` — Buyer / Seller toggle)** | ☐ | ☐ |
| **Seller Dashboard — Overview & My Products (`/seller`)** | ☐ | ☐ |
| **Seller Dashboard — Add Product Form & QR Shipping Tag Modal** | ☐ | ☐ |
| **Seller Dashboard — Orders & QR Tags + Shop Profile (`/seller`)** | ☐ | ☐ |
| **Public Seller Storefront (`/sellers/:slug`)** | ☐ | ☐ |

*(Milestone 2 later: `/orders` Buyer Orders + updated receipt-confirm state on `/verify/:code`.)*

---

## 7. Phased Build Order (After Stitch Approval)

Each phase pauses for your verification and approval before moving to the next:

- **Phase A (Stitch):** Generate & review Auth + Seller screens in Stitch Canvas (`DESIGN.md` tokens only).
- **Phase B (Data & Auth Core):** Create `src/types/demo.ts`, `src/data/sellers.ts`, `src/hooks/useAuth.tsx`, `src/hooks/useSellerStore.tsx`, `src/hooks/useOrders.tsx`, `Reset Demo Data` helper, merge custom items/certs inside `catalog.ts` & `verify.ts`.
- **Phase C (Auth UI & Header):** Build `/login`, `/signup`, `ProtectedSellerRoute`, and Header Account Menu (`SiteChrome.tsx`).
- **Phase D (Public Storefront):** Build `/sellers/:slug` and link seller names from `ProductCard`, `ProductDetailPage`, and `PassportPage`.
- **Phase E (Seller Dashboard):** Build `/seller` (`Overview`, `My Products` + Add/Edit + client-side SHA-256 cert signing, `Orders & QR Tags` + Printable Shipping Tag modal, `Shop Profile`).
- **Phase F (Integration & QA):** Verify checkout writes into `ethiocraft-orders` → appears in `/seller` → print tag → scan QR → passes `verifyCode()`; test `Reset Demo Data`, EN/አማ, Light/Dark, lint & build.
- **Phase G (Milestone 2 — Buyer Side):** Design in Stitch & build `/orders` + order-linked `Confirm Authentic & Received` flow closing the full loop.

---

## 8. Quick Check Before Starting Phase A

1. Are the **4 Seller Dashboard tabs** (`Overview`, `My Products`, `Orders & QR Tags`, `Shop Profile`) the right scope — anything to add or drop?
2. Should **`Add Product`** let sellers **upload a real photo from their computer** (resized for `localStorage`) *and* offer **preset craft photos** for instant live demos?
3. When ready, say **"start Phase A in Stitch"** and I'll generate the Auth + Seller screens on your Stitch Canvas for review first — zero code changes until you approve them.
