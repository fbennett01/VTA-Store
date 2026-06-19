/**
 * Shopify Storefront API integration (headless).
 *
 * This layer is DORMANT by default. With no Shopify env vars set, the site
 * renders the static catalog below and the cart is local-only — exactly the
 * current behavior. Set the two env vars and the catalog comes from Shopify
 * and the Checkout button hands off to Shopify's hosted checkout.
 *
 * The public Storefront token is designed to be exposed client-side (read +
 * cart only), so NEXT_PUBLIC_* is correct and safe here.
 *
 * To turn it on (no code change):
 *   NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
 *   NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN=<public Storefront API token>
 *   NEXT_PUBLIC_SHOPIFY_API_VERSION=2026-04   # optional, this is the default
 * Then redeploy. Tag the three hero products `signature` in Shopify so they
 * land in the "Black Collection" grid; everything else falls into "Shop All".
 */

export type Product = {
  id: string;
  name: string;
  blurb: string;
  price: number;
  image: string;
  badge?: string;
  /** Shopify ProductVariant GID — present only when sourced from Shopify; used at checkout. */
  variantId?: string;
};

export type Catalog = { signatures: Product[]; shopAll: Product[] };

const DOMAIN = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN?.replace(
  /^https?:\/\//,
  ""
).replace(/\/$/, "");
const TOKEN = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN;
const API_VERSION = process.env.NEXT_PUBLIC_SHOPIFY_API_VERSION || "2026-04";

/** True only when both the store domain and a Storefront token are configured. */
export const shopifyEnabled = Boolean(DOMAIN && TOKEN);

async function storefront<T>(
  query: string,
  variables: Record<string, unknown> = {}
): Promise<T> {
  const res = await fetch(`https://${DOMAIN}/api/${API_VERSION}/graphql.json`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": TOKEN as string,
    },
    body: JSON.stringify({ query, variables }),
  });
  if (!res.ok) throw new Error(`Shopify Storefront API ${res.status}`);
  const json = await res.json();
  if (json.errors?.length) {
    throw new Error(json.errors[0]?.message ?? "Storefront API error");
  }
  return json.data as T;
}

/* ------------------------------ Catalog ------------------------------ */

const PRODUCTS_QUERY = /* GraphQL */ `
  query Catalog($first: Int!) {
    products(first: $first) {
      edges {
        node {
          id
          title
          description
          tags
          featuredImage { url }
          priceRange { minVariantPrice { amount } }
          variants(first: 1) { edges { node { id } } }
        }
      }
    }
  }
`;

type GqlNode = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  featuredImage: { url: string } | null;
  priceRange: { minVariantPrice: { amount: string } };
  variants: { edges: { node: { id: string } }[] };
};
type GqlProducts = { products: { edges: { node: GqlNode }[] } };

function mapProduct(n: GqlNode): Product {
  const isSignature = (n.tags ?? []).some((t) => t.toLowerCase() === "signature");
  return {
    id: n.id,
    name: n.title,
    // Keep exact money (e.g. 29.99) — never round; the UI formats for display.
    blurb: (n.description ?? "").split("\n")[0] || n.title,
    price: Number(n.priceRange.minVariantPrice.amount),
    image: n.featuredImage?.url ?? "",
    badge: isSignature ? "SIGNATURE" : undefined,
    variantId: n.variants.edges[0]?.node.id,
  };
}

async function getShopifyCatalog(): Promise<Catalog> {
  const data = await storefront<GqlProducts>(PRODUCTS_QUERY, { first: 50 });
  const products = data.products.edges.map((e) => mapProduct(e.node));
  return {
    signatures: products.filter((p) => p.badge === "SIGNATURE"),
    shopAll: products.filter((p) => p.badge !== "SIGNATURE"),
  };
}

/** Returns the Shopify catalog when configured, otherwise the static one.
 *  Never throws and never returns empty — the page is always populated. */
export async function getCatalog(): Promise<Catalog> {
  if (!shopifyEnabled) return STATIC_CATALOG;
  try {
    const c = await getShopifyCatalog();
    if (!c.signatures.length && !c.shopAll.length) return STATIC_CATALOG;
    return c;
  } catch (e) {
    console.warn("[shopify] catalog fetch failed; using static catalog:", e);
    return STATIC_CATALOG;
  }
}

/* ------------------------------ Checkout ----------------------------- */

const CART_CREATE = /* GraphQL */ `
  mutation CartCreate($input: CartInput!) {
    cartCreate(input: $input) {
      cart { id checkoutUrl }
      userErrors { message }
    }
  }
`;

type GqlCartCreate = {
  cartCreate: {
    cart: { id: string; checkoutUrl: string } | null;
    userErrors: { message: string }[];
  };
};

/** Creates a Shopify cart from the given variant lines and returns the hosted
 *  checkout URL, or null if checkout couldn't be started. */
export async function createShopifyCheckout(
  lines: { variantId: string; quantity: number }[]
): Promise<string | null> {
  const data = await storefront<GqlCartCreate>(CART_CREATE, {
    input: {
      lines: lines.map((l) => ({ merchandiseId: l.variantId, quantity: l.quantity })),
    },
  });
  const { cart, userErrors } = data.cartCreate;
  if (userErrors?.length) {
    console.warn("[shopify] cartCreate userErrors:", userErrors);
  }
  return cart?.checkoutUrl ?? null;
}

/* --------------------------- Static fallback -------------------------- */

export const STATIC_SIGNATURES: Product[] = [
  {
    id: "vta-hoodie",
    name: "VTA Hoodie",
    blurb: "The signature. Heavyweight black fleece, white VTA arrow on the chest.",
    price: 55,
    image: "/vta_hoodie.jpeg",
    badge: "SIGNATURE",
  },
  {
    id: "vta-tee",
    name: "VTA Tee",
    blurb: "The everyday black tee, carrying the VTA arrow. Wears in, never out.",
    price: 30,
    image: "/vta_tee.jpeg",
    badge: "SIGNATURE",
  },
  {
    id: "vta-cap",
    name: "VTA Cap",
    blurb: "Six-panel black baseball cap, VTA arrow embroidered up front.",
    price: 28,
    image: "/vta_cap.jpeg",
    badge: "SIGNATURE",
  },
];

export const STATIC_SHOP_ALL: Product[] = [
  {
    id: "stoke-tee",
    name: "Share the Stoke Tee",
    blurb: "Soft sand cotton. Three words that run this town.",
    price: 30,
    image: "/share_the_stoke_tee.jpeg",
  },
  {
    id: "805-tee",
    name: "The 805 Tee",
    blurb: "Vintage white. Sunset, coastline, and the only code that matters.",
    price: 30,
    image: "/the_805_tee.jpeg",
  },
  {
    id: "forward-crew",
    name: "Keep Moving Forward Crew",
    blurb: "Navy crewneck, civic-pride print. For the long game.",
    price: 50,
    image: "/keep_moving_forward_crew.jpeg",
  },
  {
    id: "sunset-tote",
    name: "Lined Sunset Tote",
    blurb: "Heavy natural canvas. Farmers-market ready, planet-friendly.",
    price: 24,
    image: "/lined_sunset_tote.jpeg",
  },
  {
    id: "vta-beanie",
    name: "VTA Beanie",
    blurb: "Black cuffed knit, embroidered VTA arrow. Foggy-morning standard.",
    price: 26,
    image: "/vta_beanie.jpeg",
  },
  {
    id: "vta-stickers",
    name: "VTA Sticker Pack",
    blurb: "Five die-cut weatherproof stickers. Slap ’em on everything.",
    price: 12,
    image: "/vta_sticker_pack.jpeg",
  },
];

export const STATIC_CATALOG: Catalog = {
  signatures: STATIC_SIGNATURES,
  shopAll: STATIC_SHOP_ALL,
};
