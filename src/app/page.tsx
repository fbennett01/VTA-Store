"use client";

import { useState, useRef, useCallback, useEffect, memo } from "react";
import {
  type Product,
  STATIC_CATALOG,
  getCatalog,
  shopifyEnabled,
  createShopifyCheckout,
} from "@/lib/storefront";

type CartLine = { product: Product; qty: number };

/** Whole dollars render as "$55"; anything with cents renders as "$12.50". */
const formatPrice = (n: number) =>
  Number.isInteger(n) ? `$${n}` : `$${n.toFixed(2)}`;

/** Hoisted out of Home so its identity is stable — otherwise React remounts
 *  every card (and reloads every image) on each cart/toast state change. */
const ProductCard = memo(function ProductCard({
  p,
  added,
  onAdd,
}: {
  p: Product;
  added: boolean;
  onAdd: (p: Product) => void;
}) {
  return (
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
          <span className="price">{formatPrice(p.price)}</span>
          <button
            className={`add${added ? " added" : ""}`}
            onClick={() => onAdd(p)}
          >
            {added ? "Added ✓" : "Add to bag"}
          </button>
        </div>
      </div>
    </article>
  );
});

export default function Home() {
  const [signatures, setSignatures] = useState<Product[]>(STATIC_CATALOG.signatures);
  const [shopAll, setShopAll] = useState<Product[]>(STATIC_CATALOG.shopAll);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState("Added to bag ✓");
  const [toastShow, setToastShow] = useState(false);
  const [addedId, setAddedId] = useState<string | null>(null);
  const [checkingOut, setCheckingOut] = useState(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const addedTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const bagBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const cartWasOpen = useRef(false);

  // When Shopify is configured, swap the static catalog for live products.
  // Falls back silently to the static catalog on any error.
  useEffect(() => {
    if (!shopifyEnabled) return;
    let active = true;
    getCatalog().then((c) => {
      if (!active) return;
      setSignatures(c.signatures);
      setShopAll(c.shopAll);
    });
    return () => {
      active = false;
    };
  }, []);

  // Lock background scroll while the cart drawer is open.
  useEffect(() => {
    document.body.style.overflow = cartOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [cartOpen]);

  // Escape closes the cart and the mobile menu.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setCartOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Move focus into the drawer on open; restore it to the Bag button on close.
  useEffect(() => {
    if (cartOpen) {
      closeBtnRef.current?.focus({ preventScroll: true });
      cartWasOpen.current = true;
    } else if (cartWasOpen.current) {
      bagBtnRef.current?.focus({ preventScroll: true });
      cartWasOpen.current = false;
    }
  }, [cartOpen]);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setToastShow(true);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastShow(false), 1700);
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

  const changeQty = useCallback((id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((l) => (l.product.id === id ? { ...l, qty: l.qty + delta } : l))
        .filter((l) => l.qty > 0)
    );
  }, []);

  const handleCheckout = useCallback(async () => {
    if (cart.length === 0) return;
    const lines = cart
      .filter((l) => l.product.variantId)
      .map((l) => ({ variantId: l.product.variantId as string, quantity: l.qty }));
    // No Shopify configured (or static products with no variant) → placeholder.
    if (!shopifyEnabled || lines.length === 0) {
      showToast("Checkout coming soon ✓");
      return;
    }
    try {
      setCheckingOut(true);
      const url = await createShopifyCheckout(lines);
      if (url) {
        window.location.href = url;
        return;
      }
      showToast("Couldn’t start checkout — try again");
    } catch {
      showToast("Couldn’t start checkout — try again");
    }
    setCheckingOut(false);
  }, [cart, showToast]);

  const closeMenu = () => setMenuOpen(false);

  const count = cart.reduce((a, l) => a + l.qty, 0);
  const subtotal = cart.reduce((a, l) => a + l.product.price * l.qty, 0);

  return (
    <>
      <div className="announce">
        FREE U.S. SHIPPING OVER $75 &nbsp;&middot;&nbsp;{" "}
        <b>Every order moves Ventura forward.</b>
      </div>

      <header>
        <div className="wrap nav">
          <a className="logo" href="#top" onClick={closeMenu}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/ventura_forward.png" alt="Ventura Forward" />
          </a>
          <nav id="primary-nav" className={menuOpen ? "open" : ""}>
            <a href="#signature" onClick={closeMenu}>Signature</a>
            <a href="#shop" onClick={closeMenu}>Shop</a>
            <a href="#mission" onClick={closeMenu}>Our City</a>
            <a href="#about" onClick={closeMenu}>About</a>
          </nav>
          <div className="nav-actions">
            <button
              className={`menu-toggle${menuOpen ? " open" : ""}`}
              aria-label="Menu"
              aria-expanded={menuOpen}
              aria-controls="primary-nav"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span />
              <span />
              <span />
            </button>
            <button
              ref={bagBtnRef}
              className="bag"
              onClick={() => setCartOpen(true)}
              aria-label={`Open bag, ${count} item${count === 1 ? "" : "s"}`}
            >
              Bag (<span>{count}</span>)
            </button>
          </div>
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

      <div className="marquee" aria-hidden="true">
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
          {signatures.map((p) => (
            <ProductCard
              key={p.id}
              p={p}
              added={addedId === p.id}
              onAdd={addToBag}
            />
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
          {shopAll.map((p) => (
            <ProductCard
              key={p.id}
              p={p}
              added={addedId === p.id}
              onAdd={addToBag}
            />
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
      <aside
        className={`cart${cartOpen ? " open" : ""}`}
        aria-label="Shopping bag"
        // `inert` removes the closed drawer's controls from tab order + a11y tree.
        inert={!cartOpen}
      >
        <div className="cart-head">
          <h3>Your Bag</h3>
          <button
            ref={closeBtnRef}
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
                  <p>{formatPrice(l.product.price)}</p>
                  <div className="qty">
                    <button
                      onClick={() => changeQty(l.product.id, -1)}
                      aria-label={`Decrease ${l.product.name} quantity`}
                    >
                      &minus;
                    </button>
                    <span>{l.qty}</span>
                    <button
                      onClick={() => changeQty(l.product.id, 1)}
                      aria-label={`Increase ${l.product.name} quantity`}
                    >
                      +
                    </button>
                  </div>
                </div>
                <span className="lineprice">
                  {formatPrice(l.product.price * l.qty)}
                </span>
              </div>
            ))
          )}
        </div>
        <div className="cart-foot">
          <div className="cart-sub">
            <span>Subtotal</span>
            <b>{formatPrice(subtotal)}</b>
          </div>
          <button
            className="checkout"
            disabled={cart.length === 0 || checkingOut}
            onClick={handleCheckout}
          >
            {checkingOut ? "Starting…" : "Checkout"}
          </button>
          <p className="cart-note">
            Free U.S. shipping over $75 &middot; Every order moves Ventura
            forward.
          </p>
        </div>
      </aside>

      <div
        className={`toast${toastShow ? " show" : ""}`}
        role="status"
        aria-live="polite"
      >
        {toastMsg}
      </div>
    </>
  );
}
