"use client";

import { useState, useRef, useCallback } from "react";

type Product = {
  id: string;
  name: string;
  blurb: string;
  price: number;
  image: string;
  badge?: string;
};

const SIGNATURES: Product[] = [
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

const SHOP_ALL: Product[] = [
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

type CartLine = { product: Product; qty: number };

export default function Home() {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [addedId, setAddedId] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const addedTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 1700);
  }, []);

  const addToBag = useCallback(
    (product: Product) => {
      setCart((prev) => {
        const i = prev.findIndex((l) => l.product.id === product.id);
        if (i > -1) {
          const next = [...prev];
          next[i] = { ...next[i], qty: next[i].qty + 1 };
          return next;
        }
        return [...prev, { product, qty: 1 }];
      });
      showToast("Added to bag ✓");
      setAddedId(product.id);
      if (addedTimer.current) clearTimeout(addedTimer.current);
      addedTimer.current = setTimeout(() => setAddedId(null), 1200);
    },
    [showToast]
  );

  const changeQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((l) => (l.product.id === id ? { ...l, qty: l.qty + delta } : l))
        .filter((l) => l.qty > 0)
    );
  };

  const count = cart.reduce((a, l) => a + l.qty, 0);
  const subtotal = cart.reduce((a, l) => a + l.product.price * l.qty, 0);

  const ProductCard = ({ p }: { p: Product }) => (
    <article className="card">
      <div className="card-img">
        {p.badge && <span className="badge">{p.badge}</span>}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.image} alt={p.name} loading="lazy" />
      </div>
      <div className="card-body">
        <h3>{p.name}</h3>
        <p>{p.blurb}</p>
        <div className="card-foot">
          <span className="price">${p.price}</span>
          <button
            className={`add${addedId === p.id ? " added" : ""}`}
            onClick={() => addToBag(p)}
          >
            {addedId === p.id ? "Added ✓" : "Add to bag"}
          </button>
        </div>
      </div>
    </article>
  );

  return (
    <>
      <div className="announce">
        FREE U.S. SHIPPING OVER $75 &nbsp;&middot;&nbsp;{" "}
        <b>Every order moves Ventura forward.</b>
      </div>

      <header>
        <div className="wrap nav">
          <a className="logo" href="#top">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/ventura_forward.png" alt="Ventura Forward" />
          </a>
          <nav>
            <a href="#signature">Signature</a>
            <a href="#shop">Shop</a>
            <a href="#mission">Our City</a>
            <a href="#about">About</a>
          </nav>
          <button className="bag" onClick={() => setCartOpen(true)}>
            Bag (<span>{count}</span>)
          </button>
        </div>
      </header>

      <div id="top" className="hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="bg" src="/hero_bg.jpeg" alt="Ventura coastline at golden hour" />
        <div className="scrim" />
        <div className="wrap inner">
          <div className="kick">Ventura &middot; California &middot; 805</div>
          <h1>Share the Stoke</h1>
          <p>
            Ventura&rsquo;s community goods. Wear your city &mdash; every order
            funds the work that keeps it moving forward.
          </p>
          <div className="btns">
            <a className="btn btn-coral" href="#signature">
              Shop the goods
            </a>
            <a className="btn btn-ghost" href="#mission">
              Our mission
            </a>
          </div>
        </div>
      </div>

      <div className="marquee">
        <div className="track">
          <span>
            VENTURA FORWARD<b>&#10022;</b>SHARE THE STOKE<b>&#10022;</b>805
            <b>&#10022;</b>KEEP VENTURA MOVING FORWARD<b>&#10022;</b>VENTURA
            FORWARD<b>&#10022;</b>SHARE THE STOKE<b>&#10022;</b>805<b>&#10022;</b>
            KEEP VENTURA MOVING FORWARD<b>&#10022;</b>
          </span>
        </div>
      </div>

      <section className="block wrap" id="signature">
        <div className="lbl">The Signatures</div>
        <h2>The black collection.</h2>
        <p className="sub">
          Three essentials, one mark. The VTA arrow in white on black &mdash;
          simple, clean, unmistakably Ventura.
        </p>
        <div className="grid sig">
          {SIGNATURES.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </section>

      <section className="block wrap" id="shop" style={{ paddingTop: 0 }}>
        <div className="lbl">Shop All</div>
        <h2>The rest of the lineup.</h2>
        <p className="sub">
          Printed on demand, shipped from the U.S. Every piece funds local
          initiatives.
        </p>
        <div className="grid">
          {SHOP_ALL.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </section>

      <section className="block mission" id="mission">
        <div className="wrap">
          <div className="lbl" style={{ color: "var(--coral)" }}>
            The Mission
          </div>
          <h2>
            Every purchase <span className="coral">moves Ventura forward.</span>
          </h2>
          <p className="lede">
            This is more than merch. A share of every sale goes back into the
            community work Ventura Forward champions &mdash; across the five
            things that make this town ours.
          </p>
          <div className="pillars">
            <div className="pillar">
              <div className="ic">🛟</div>
              <h4>Safety</h4>
              <span>Streets &amp; shores</span>
            </div>
            <div className="pillar">
              <div className="ic">🏛️</div>
              <h4>Public</h4>
              <span>Civic life</span>
            </div>
            <div className="pillar">
              <div className="ic">🌅</div>
              <h4>Land</h4>
              <span>Open space</span>
            </div>
            <div className="pillar">
              <div className="ic">🎨</div>
              <h4>Beautify</h4>
              <span>Local pride</span>
            </div>
            <div className="pillar">
              <div className="ic">🏄</div>
              <h4>Recreation</h4>
              <span>Parks &amp; surf</span>
            </div>
          </div>
        </div>
      </section>

      <section className="split" id="about">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/wearing_the_vta_hoodie_at_the_ventura_pier.jpeg"
          alt="Wearing the VTA hoodie at the Ventura pier"
        />
        <div className="txt">
          <div className="lbl">The Brand</div>
          <h2>Made for Venturans, by Ventura Forward.</h2>
          <p>
            From local news to community clean-ups to City Council, Ventura
            Forward connects this city to what&rsquo;s happening now. The shop is
            how you carry a piece of it &mdash; and back the cause &mdash;
            wherever you go.
          </p>
          <a className="btn btn-coral" href="#signature">
            Shop the goods
          </a>
        </div>
      </section>

      <footer>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="fwm" src="/fwm_13.png" alt="" />
        <div className="wrap">
          <div className="fcols">
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="flogo" src="/footer_logo.png" alt="Ventura Forward" />
              <p>
                Ventura&rsquo;s community goods.
                <br />
                Share the Stoke.
              </p>
            </div>
            <div>
              <h5>Shop</h5>
              <a href="#signature">Signature</a>
              <a href="#shop">All products</a>
              <a href="#shop">Apparel</a>
              <a href="#shop">Accessories</a>
            </div>
            <div>
              <h5>Connect</h5>
              <a
                href="https://www.venturaforward.org"
                target="_blank"
                rel="noopener noreferrer"
              >
                venturaforward.org
              </a>
              <a
                href="https://www.instagram.com/venturaforward/"
                target="_blank"
                rel="noopener noreferrer"
              >
                @venturaforward
              </a>
              <a href="mailto:hello@venturaforward.org">hello@venturaforward.org</a>
              <a href="tel:+18053208758">+1 805-320-8758</a>
            </div>
          </div>
          <div className="fbar">
            <span>&copy; 2026 Ventura Forward &middot; Share the Stoke</span>
            <span>Ventura, California &middot; Free U.S. shipping over $75</span>
          </div>
        </div>
      </footer>

      {/* Cart drawer */}
      <div
        className={`cart-overlay${cartOpen ? " open" : ""}`}
        onClick={() => setCartOpen(false)}
      />
      <aside className={`cart${cartOpen ? " open" : ""}`} aria-hidden={!cartOpen}>
        <div className="cart-head">
          <h3>Your Bag</h3>
          <button
            className="cart-close"
            onClick={() => setCartOpen(false)}
            aria-label="Close bag"
          >
            &times;
          </button>
        </div>
        <div className="cart-items">
          {cart.length === 0 ? (
            <p className="cart-empty">Your bag is empty.</p>
          ) : (
            cart.map((l) => (
              <div className="cart-row" key={l.product.id}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={l.product.image} alt={l.product.name} />
                <div className="info">
                  <h4>{l.product.name}</h4>
                  <p>${l.product.price}</p>
                  <div className="qty">
                    <button
                      onClick={() => changeQty(l.product.id, -1)}
                      aria-label="Decrease quantity"
                    >
                      &minus;
                    </button>
                    <span>{l.qty}</span>
                    <button
                      onClick={() => changeQty(l.product.id, 1)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                </div>
                <span className="lineprice">${l.product.price * l.qty}</span>
              </div>
            ))
          )}
        </div>
        <div className="cart-foot">
          <div className="cart-sub">
            <span>Subtotal</span>
            <b>${subtotal}</b>
          </div>
          <button
            className="checkout"
            disabled={cart.length === 0}
            onClick={() => showToast("Checkout coming soon ✓")}
          >
            Checkout
          </button>
          <p className="cart-note">
            Free U.S. shipping over $75 &middot; Every order moves Ventura
            forward.
          </p>
        </div>
      </aside>

      <div className={`toast${toast ? " show" : ""}`}>{toast ?? "Added to bag ✓"}</div>
    </>
  );
}
