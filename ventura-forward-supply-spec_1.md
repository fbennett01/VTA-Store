# Ventura Forward Supply — Storefront Build Spec
**Audience: an autonomous coding agent (Google Antigravity).** This file is the single source of truth. Read it fully, plan, then build and self-verify in the browser. Build the *production-shaped* version — a real Next.js app, not a single HTML file.

---

## Kickoff prompt (paste into the agent)

> You are the design + build lead for a new e-commerce storefront. The complete source of truth is this file — read it fully before doing anything. Run in autopilot: produce an Implementation Plan artifact first, then execute end-to-end without pausing for confirmation. Scaffold the Next.js app, build every section and component, run the dev server, and verify your own work in the built-in browser against the Acceptance Criteria in §12 — screenshot the hero, product grid, quick-view, and cart at 1280px and 390px, and record the add-to-cart → cart-open flow. Iterate until every criterion passes, then hand me the artifacts. Honor the creative direction in §3 (dusk-navy palette, NOT the cream/serif/terracotta AI-default; signature is "Forward" as motion). Do not invent a giveback percentage — use the soft copy in §14. All graphic marks must be original SVG, no stock, no copyrighted IP.

---

## 0. The mission (definition of done)

Build a complete, responsive, single-page storefront for **Ventura Forward Supply** — the first merch drop ("Drop 01") for Ventura Forward, a local-pride + civic organization in Ventura, CA. The store sells 8 apparel/accessory SKUs. There is no real product photography yet, so every product is shown as an **original flat SVG apparel mockup with its graphic rendered on it**. Cart and quick-view are fully functional client-side. Checkout is intentionally stubbed (Shopify comes later). Done = every item in §12 passes in the built-in browser at both desktop and mobile widths, and the artifacts in §15 are produced.

## 1. How to run this

- **Plan first.** Output an Implementation Plan artifact (component tree, file structure, task list) before writing code.
- **Then autopilot.** Build the whole thing without stopping for confirmation. If you hit a genuine blocker, make the most reasonable assumption, note it inline, and keep moving.
- **Verify yourself.** Run the dev server, open the built-in browser, and walk §12 criterion by criterion. Fix failures and re-verify. Use screenshots/recordings as proof (§15).
- **Quality floor is non-negotiable** (§11): responsive to mobile, visible keyboard focus, `prefers-reduced-motion` respected.

## 2. Context

Ventura Forward (est. 2014, founder Spencer Noren) promotes local businesses, events, and civic life in Ventura — heavy on coastal identity: the Pier, surf stoke, the Eastside, "Let's Go." It has a newsletter, a podcast, and a real community following. **The one-liner for Supply: wearable local pride that funds the org.** The civic/giveback angle is the differentiator — this is not generic beach-town merch. Audience: 4th-gen Venturans and brand-new neighbors alike.

## 3. Creative direction — read this twice

The aesthetic is **Ventura at dusk**: deep Pacific navy as the dominant surface, golden-hour ochre as the signature accent, kelp teal as secondary, warm sand for light panels. Products and graphics pop against the dark. Premium coastal-DTC energy (think the restraint of Norse Projects / Outerknown), not boardwalk gift shop.

**The one aesthetic risk to honor:** go dark and dusk-toned, deliberately rejecting the airy bright-beach-pastel cliché. Commit to it.

**Explicitly avoid the three AI-default looks:** (1) warm cream background + high-contrast serif + terracotta accent; (2) near-black + single acid-green/vermilion accent; (3) broadsheet hairline-rule newspaper layout. The cream-serif-terracotta default is the dangerous one here — do not drift into it. The dominant background is **navy**, not cream.

**The signature is "Forward" as motion.** The word *Forward* is directional; encode momentum everywhere: a `»»»` chevron motif that runs through the wordmark, a forward-scrolling marquee ticker, the cart CTA ("Forward to checkout"), and hover states that nudge right/up. Spend the boldness here; keep everything else quiet.

**Structural devices must mean something.** Drop/product numbering (01–08) is legitimate because it's a real sequence (a drop of N pieces). A mono "utility layer" (JetBrains Mono) carries labels, sizes, prices-as-data, and the Ventura coordinates — it reads like a civic field guide and earns its place.

## 4. Tech stack & setup

- **Next.js (App Router) + TypeScript.**
- **Tailwind CSS** with the tokens in §5 wired into `tailwind.config`.
- **framer-motion** for the forward-motion micro-interactions (marquee, drawer, quick-view, hover, page-load reveal). Gate all motion behind `prefers-reduced-motion`.
- **Client-side cart state** via Zustand (or React Context if simpler) — `{ items, addItem, removeItem, updateQty, subtotal, count }`.
- **Mock product data** in `lib/products.ts` (§7), typed. Structure it behind a thin `getProducts()` so a Shopify Storefront API adapter can replace it later without touching components.
- **Vercel-ready** (default Next config, no server secrets required for the prototype).
- Google Fonts: Libre Caslon Text, Inter, JetBrains Mono via `next/font`.
- No backend, no auth, no localStorage/sessionStorage required.

Suggested structure:
```
app/page.tsx, app/layout.tsx, app/globals.css
components/{TopBar,Marquee,Hero,DropGrid,ProductCard,QuickView,CartDrawer,Giveback,MarkSystem,Newsletter,Footer,Toast}.tsx
components/mockups/{GarmentMockup,marks}.tsx   // original SVG mockups + mark set
lib/{products.ts, cart.ts, types.ts}
public/marks/*.svg                              // see §8
```

## 5. Design tokens

| Token | Hex | Role |
|---|---|---|
| `ink-900` | `#0D1B2A` | Primary dark surface, default text-on-light, default print ink |
| `ink-800` | `#122738` | Raised dark surface (card hover, drawer) |
| `ink-700` | `#1B3346` | Highest dark surface / gradients |
| `tide-600` | `#0E6E68` | Secondary brand (kelp/water), giveback eyebrow |
| `tide-400` | `#2E9D93` | Tide highlight, toast |
| `sun-500` | `#E7A33C` | Signature accent — CTAs, the "forward" word, chevrons |
| `sun-400` | `#F2BC63` | Sun hover |
| `sunset` | `#DC5B3E` | Rare punctuation only (e.g., one product's print) |
| `sand-100` | `#F1E7D2` | Light panel background (giveback), a garment color |
| `sand-200` | `#E6D8BB` | Light panel detail |
| `paper` | `#F8F3E8` | Lightest text on dark / lightest surface |

**Type:** Libre Caslon Text = display (headlines, product names; used big, with restraint; italic available). Inter = body/UI. JetBrains Mono = the utility layer (eyebrows, labels, sizes, prices, coordinates, drop numbers). Tight display tracking (`-0.01em`), generous mono tracking (`0.12–0.22em`, uppercase).

**Type scale (display, clamp):** hero `clamp(46px,7.4vw,104px)/0.96`; section h2 `clamp(30px,4.4vw,54px)/1.0`; product name `~21px`. Mono labels `10.5–12px`.

**Motion:** durations 200–320ms, ease-out. Marquee ~38s linear loop. Hover transforms translate 3–4px in the "forward" direction. Everything off under reduced-motion.

## 6. Information architecture (in order)

1. **Top bar** (sticky, blurred navy): VF mark + "Ventura Forward · Supply" left; nav (The Drop / Giveback / The Marks) + Cart button with live count right. Nav links collapse on mobile, Cart stays.
2. **Marquee** (sun-gold band): forward-scrolling ticker of phrases separated by `»` — "Wear the town forward", "Sharing the stoke", "Est. Ventura 2014", "Let's go", "34.27°N 119.23°W", "Printed locally", "Drop 01".
3. **Hero**: mono eyebrow ("Drop 01 — Summer '26 · Ventura, CA"), Caslon headline **"Wear the town *forward.*"** (the word "forward" in `sun-500`), lede, two CTAs ("Shop Drop 01 »" sun, "The giveback" ghost). **Signature visual:** an original SVG composition — a single-line Ventura Pier + a rising sun, with large forward chevrons sweeping off it in a motion-fade (full→62%→32% opacity). A mono meta row (EST 2014 / coordinates / 8 pieces).
4. **The Drop**: section head ("Eight pieces. One direction."), then the 8-product editorial grid (4-col desktop → 2 → 1, hairline dividers).
5. **Giveback** (sand-100 panel — the one light section): why Supply exists; soft giveback copy (§14); a 3-cell stat strip (2014 founded / 100% printed locally / ↑ proceeds → local).
6. **The Marks**: the original SVG mark system on a grid (monogram, pier, point, 805, coordinates, the stoke, forward sun, wordmark) — sells the visual system.
7. **Newsletter**: "Get the next drop first." email capture (validates, shows a toast; no real submit).
8. **Footer**: VF mark + tagline, link columns (Shop / The Org / Support), meta row (© 2026 · coordinates · "Designed forward by Overlook Strategy").

## 7. Product data (drop into `lib/products.ts`)

```ts
export type Colorway = { name: string; garment: string; ink: string };
export type ArtKey =
  | "wordmark" | "pier" | "point" | "monogram" | "o805" | "stoke" | "coords" | "sun";
export type GarmentType = "tee" | "hoodie" | "cap" | "tote" | "beanie" | "sticker";

export type Product = {
  id: string; name: string; type: GarmentType; price: number;
  tag: string; art: ArtKey; blurb: string; long: string;
  sizes: string[]; unavailable: string[]; care: string; colorways: Colorway[];
};

export const PRODUCTS: Product[] = [
  { id:"wordmark-tee", name:"The Wordmark Tee", type:"tee", price:32, tag:"Tee", art:"wordmark",
    blurb:"Heavyweight cotton · stacked Caslon",
    long:"The flagship. The Ventura Forward wordmark stacked in Libre Caslon with the forward chevrons running between — a quiet civic flag you can wear to the farmers market or a council meeting.",
    sizes:["S","M","L","XL","2XL"], unavailable:["2XL"],
    care:"6.5oz ringspun cotton · water-based screen print · printed in Ventura County.",
    colorways:[{name:"Navy",garment:"#15293B",ink:"#F1E7D2"},{name:"Sand",garment:"#E6D8BB",ink:"#15293B"}] },

  { id:"pier-tee", name:"The Pier Tee", type:"tee", price:34, tag:"Tee", art:"pier",
    blurb:"Single-line pier · rising sun",
    long:"One continuous line for the pier you've walked a hundred times, a sun coming up over the point. The most Ventura thing in the drop without ever saying the word.",
    sizes:["S","M","L","XL","2XL"], unavailable:[],
    care:"6.5oz ringspun cotton · one-color discharge print · printed in Ventura County.",
    colorways:[{name:"Fog",garment:"#D9DDD6",ink:"#0E6E68"},{name:"Navy",garment:"#15293B",ink:"#E7A33C"}] },

  { id:"point-hoodie", name:"The Point Hoodie", type:"hoodie", price:68, tag:"Fleece", art:"point",
    blurb:"Heavyweight fleece · chest mark",
    long:"A small point-break mark on the chest, nothing on the back. Built for marine-layer mornings and bonfire nights. Heavyweight, brushed inside, broken-in from day one.",
    sizes:["S","M","L","XL","2XL"], unavailable:[],
    care:"400gsm cotton/poly fleece · embroidered chest mark · relaxed fit.",
    colorways:[{name:"Ink",garment:"#0F2031",ink:"#E7A33C"},{name:"Kelp",garment:"#1C4A45",ink:"#F1E7D2"}] },

  { id:"805-cap", name:"The 805 Cap", type:"cap", price:34, tag:"Headwear", art:"o805",
    blurb:"Unstructured 6-panel · embroidered",
    long:"Low-profile, unstructured, broken-in. The 805 in mono with three chevrons underneath. Adjustable, runs true, the one you'll lose and have to buy again.",
    sizes:["OS"], unavailable:[],
    care:"100% washed cotton twill · embroidered front · adjustable strap.",
    colorways:[{name:"Sand",garment:"#E6D8BB",ink:"#15293B"},{name:"Navy",garment:"#15293B",ink:"#E7A33C"}] },

  { id:"forward-tote", name:"The Forward Tote", type:"tote", price:26, tag:"Accessory", art:"coords",
    blurb:"Natural canvas · coordinates",
    long:"Heavy natural canvas with Ventura's coordinates and the chevrons. Farmers market on Saturday, beach on Sunday, groceries the rest of the week. Built to outlast the trend.",
    sizes:["OS"], unavailable:[],
    care:"12oz natural cotton canvas · reinforced handles · interior pocket.",
    colorways:[{name:"Natural",garment:"#E9DFC8",ink:"#15293B"}] },

  { id:"stoke-tee", name:"The Stoke Tee", type:"tee", price:32, tag:"Tee", art:"stoke",
    blurb:"Sharing the stoke · script",
    long:"Straight off the podcast. 'Sharing the Stoke' in italic Caslon over a two-line swell. The one for people who already know what Ventura Forward means.",
    sizes:["S","M","L","XL","2XL"], unavailable:[],
    care:"6.5oz ringspun cotton · two-color print · printed in Ventura County.",
    colorways:[{name:"Sand",garment:"#E6D8BB",ink:"#DC5B3E"},{name:"Kelp",garment:"#1C4A45",ink:"#F1E7D2"}] },

  { id:"local-beanie", name:"The Local Beanie", type:"beanie", price:30, tag:"Headwear", art:"monogram",
    blurb:"Cuffed knit · woven label",
    long:"A cuffed knit with the VF monogram on a woven label. For the four mornings a year it's actually cold in Ventura — and for everyone who moved from somewhere it isn't.",
    sizes:["OS"], unavailable:[],
    care:"Fine-gauge acrylic knit · woven monogram label · cuffed fit.",
    colorways:[{name:"Ink",garment:"#0F2031",ink:"#E7A33C"},{name:"Kelp",garment:"#1C4A45",ink:"#F1E7D2"}] },

  { id:"marks-stickers", name:"The Marks Sticker Set", type:"sticker", price:8, tag:"Accessory", art:"monogram",
    blurb:"5 die-cut vinyl · weatherproof",
    long:"The whole mark system as weatherproof die-cut vinyl — monogram, pier, point, 805, coordinates. For the water bottle, the laptop, the back of the truck. The cheapest way to fly the flag.",
    sizes:["SET"], unavailable:[],
    care:"5 die-cut weatherproof vinyl stickers · UV + dishwasher safe.",
    colorways:[{name:"Sand",garment:"#E6D8BB",ink:"#15293B"},{name:"Navy",garment:"#15293B",ink:"#E7A33C"}] },
];
```

## 8. The mark system (original SVG)

All graphics are **original vector work you generate** — no stock assets, no copyrighted logos or IP, no real brand marks. Reference SVGs *may* be provided in `public/marks/` (vf-monogram, vf-wordmark, vf-pier, vf-805, vf-forward-chevrons); if present, use/refine them; if absent, generate originals to these descriptions:

- **monogram** — a forward chevron (a downward `V`/double-chevron) inside a thin ring; reads as "VF".
- **wordmark** — "VENTURA" over "FORWARD" in Libre Caslon, with a row of `»` chevrons between the two words.
- **pier** — a single continuous-line Ventura Pier (deck + pilings + a few swell lines) with a solid rising sun disc.
- **point** — a minimal coastline/point silhouette with 2–3 offshore swell arcs and a small sun.
- **o805** — "805" set in JetBrains Mono bold with three small forward chevrons beneath.
- **coords** — chevrons above a mono lockup of `34.27°N` / `119.23°W`.
- **stoke** — "SHARING" (mono) / "the Stoke" (Caslon italic) over a two-line swell.
- **sun** — a half/rising sun with short rays (dawn = forward).

**Garment mockups:** build flat, editorial SVG silhouettes (viewBox ~`0 0 200 200`) for each `GarmentType` — tee, hoodie (with hood + kangaroo pocket), cap (crown + brim), tote (body + handles), beanie (dome + cuff), sticker (rounded "sheet"). Garment body fill = the colorway's `garment`; place the product's `art` on the chest/face filled with the colorway's `ink`. Add a soft drop shadow so garments sit on the dark stage. Switching a colorway re-renders body + ink live. Keep them clean and minimal — flat mockups read as an intentional design choice and let the line be approved before sample photography exists.

## 9. Components

`TopBar` · `Marquee` · `Hero` · `DropGrid` → `ProductCard` (stage + mockup, tag, drop number, name, blurb, colorway swatches, price, "Quick add") · `QuickView` (modal: large mockup, type eyebrow, name, price, long copy, colorway buttons, size buttons, add-to-cart, care note) · `CartDrawer` (slide-in right: line items w/ mini mockups, qty steppers, remove, giveback line, subtotal, "Forward to checkout »", prototype note) · `Giveback` · `MarkSystem` · `Newsletter` · `Footer` · `Toast` (transient confirmations). `GarmentMockup` + `marks` are pure SVG components driven by props.

## 10. Interactions & motion

- Marquee scrolls forward continuously (duplicated track for seamless loop).
- Product card: hover raises the card and nudges the mockup up ~4px. Colorway swatch click re-renders that card's mockup; active swatch ringed in `sun-500`.
- Quick add → opens QuickView. Add-to-cart disabled until a size is selected (label reads "Select a size" → "Add to cart »"). One-size items (OS/SET) auto-select.
- Add to cart → updates count (with a small pop animation), shows a toast, line appears in drawer keyed by `id+colorway+size` (same key increments qty).
- Cart drawer slides from the right; qty steppers update subtotal live; qty to 0 removes the line; empty state is an invitation, not a dead end.
- Newsletter validates a basic email and toasts success; empty cart "checkout" toasts a prototype note.
- `Esc` closes any open overlay; clicking the scrim closes it; body scroll locks while an overlay is open.

## 11. Accessibility & quality floor

Responsive 1280 → 768 → 390 (grid 4→2→1; hero art stacks above copy on mobile; nav collapses; cart drawer full-width on small screens). Visible `:focus-visible` outlines. Modal/drawer use `role="dialog"`/`aria-modal`, are focus-trapped, and restore focus on close. All interactive elements keyboard-operable. `prefers-reduced-motion: reduce` disables marquee + transitions. Color contrast meets WCAG AA (the ink/paper/sun combinations are chosen to pass; verify). Alt/aria-labels on SVG graphics. Target Lighthouse a11y ≥ 95.

## 12. Acceptance criteria (verify each in the built-in browser)

1. Hero renders on a **navy** background with the original pier+sun+chevron signature, Caslon headline with "forward" in sun-gold, both CTAs, and the mono meta row.
2. Marquee scrolls forward and loops seamlessly.
3. Exactly **8** product cards render in an editorial grid, each showing a flat SVG **garment mockup with its graphic on it**, numbered 01–08.
4. Clicking a card's colorway swatch **live-updates** that mockup's garment + ink colors.
5. "Quick add" opens QuickView with the larger mockup, all fields, colorway + size selectors; **add-to-cart is disabled until a size is chosen** (one-size items auto-select).
6. Adding items updates the **cart count badge**, fires a toast, and creates a correct line in the drawer.
7. Cart drawer slides from the right; **qty steppers update the subtotal live**; removing the last of a line removes it; empty state shows.
8. Giveback section renders on the **sand panel** with the soft copy (no numeric %), and the 3-cell stat strip.
9. "The Marks" section shows the **8 original SVG marks**.
10. Newsletter input validates and toasts on a valid email.
11. **Responsive**: clean at 1280px and 390px; nav collapses; grid reflows to 1 col.
12. Keyboard: `Esc` closes overlays; focus is visible; `prefers-reduced-motion` kills animation.

## 13. Verification protocol

`npm run dev`, open the built-in browser at `http://localhost:3000`. Walk §12 in order. For each failure: fix, reload, re-check. Capture: hero, product grid, QuickView (use The Point Hoodie), and the open cart with ≥2 line items — **at both 1280px and 390px**. Record a short browser session of: open QuickView → select size → add → cart drawer opens with the item. Don't declare done until all 12 pass.

## 14. Out of scope / seams (do not over-build)

- **No real checkout.** "Forward to checkout" is a stub that toasts a prototype note. Keep product data behind `getProducts()` so a Shopify Storefront API adapter can drop in later.
- **Giveback is soft on purpose.** Use exactly: *"A portion of every order goes back into Ventura County — beach cleanups, community events, and spotlights for small businesses finding their footing."* **Do not invent a percentage or name a specific recipient** — those are pending the client's decision.
- No CMS, no auth, no payments, no analytics, no email backend.
- Don't replace the SVG mockups with stock product photos.

## 15. Deliverables / artifacts

1. The running Next.js app (committed, Vercel-deployable).
2. Implementation Plan + task list artifacts.
3. Screenshots: hero, grid, QuickView, cart — at 1280px **and** 390px.
4. A browser recording of the add-to-cart → cart-open flow.
5. A short diff/summary of the component structure and where the Shopify seam lives.

## 16. Stretch goals (only if criteria already pass)

- Page-load reveal sequence on the hero (chevrons drawing in), reduced-motion safe.
- A real Shopify Storefront API adapter behind `getProducts()` (env-gated, falls back to mock).
- A `/drop/[id]` route per product with deep-linkable quick-view.
- A tiny `.agents/skills/` skill capturing the VF token system so future agents reuse it.
