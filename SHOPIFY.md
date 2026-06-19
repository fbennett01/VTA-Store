# Shopify (headless) — how to turn it on

The storefront is wired for **headless Shopify** but ships **dormant**. With no
env vars set it behaves exactly as it does today: products come from the static
list in `src/lib/storefront.ts`, and the cart is local-only (Checkout shows a
"coming soon" toast). Nothing in the repo touches a real store until you set the
env vars below.

## What changes when you flip it on

| Off (today) | On (env vars set) |
|---|---|
| Products from `STATIC_CATALOG` | Products from Shopify Storefront API |
| Prices/copy edited in code | Edited in Shopify admin |
| Checkout → "coming soon" toast | Checkout → Shopify hosted, secure checkout |
| Local cart only | Local cart + real checkout handoff |

The **look does not change** — same components, same CSS. Only the data source
and the checkout destination change.

## Steps (≈ when the owner is ready)

1. **Install the Headless sales channel** in the Shopify store and create a
   **public Storefront API access token**.
2. **Add the products** (9 of them) with images, prices, and one variant each.
   - Tag the three hero products (`VTA Hoodie`, `VTA Tee`, `VTA Cap`) with the
     tag **`signature`** so they render in the "Black Collection" grid. Anything
     untagged falls into "Shop All".
   - I can seed all of this for you via the Shopify MCP once you give the
     go-ahead — products, prices, descriptions, images, in one pass.
3. **Set env vars** in Vercel (Project → Settings → Environment Variables),
   copying from `.env.example`:
   - `NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN`
   - `NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN`
   - `NEXT_PUBLIC_SHOPIFY_API_VERSION` (optional; defaults to `2026-04`)
4. **Redeploy.** The build inlines the env vars; the catalog goes live.

## Safety / fallback

`getCatalog()` never throws and never returns empty: if the Shopify request
fails or returns nothing, the page silently falls back to the static catalog.
So a bad token or an empty store degrades to today's behavior rather than a
blank page.

## Where the code lives

- `src/lib/storefront.ts` — Storefront API client, product query + mapping,
  `cartCreate` checkout, and the static fallback catalog. The only Shopify file.
- `src/app/page.tsx` — loads `getCatalog()` on mount; Checkout button calls
  `createShopifyCheckout()` when Shopify is enabled.
