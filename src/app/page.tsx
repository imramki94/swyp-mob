"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";

type Product = {
  id: string;
  title: string;
  category: string;
  price: number;
  rating: number;
  reviews: number;
  stock: "In stock" | "Low stock" | "Out of stock";
  description: string;
  details: string;
  images: string[];
  variants: string[];
};

type CartItem = { product: Product; quantity: number };

const products: Product[] = [
  { id: "headphones", title: "QuietComfort Ultra Headphones", category: "Audio", price: 349, rating: 4.8, reviews: 1240, stock: "In stock", description: "Immersive sound with world-class noise cancellation.", details: "Lose yourself in your favorite music with spatial audio, plush memory foam earcups, and up to 24 hours of battery life. Switch between quiet and aware modes in one tap.", images: ["https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1000&q=85", "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=85"], variants: ["Black", "White Smoke"] },
  { id: "camera", title: "Instax Mini Evo Camera", category: "Tech", price: 199, rating: 4.6, reviews: 892, stock: "Low stock", description: "A hybrid instant camera for your best little moments.", details: "Bring your creative vision to life with 10 lens effects and 10 film effects. Print your favorite smartphone photos, or save them to your phone for sharing.", images: ["https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=1000&q=85", "https://images.unsplash.com/photo-1606986628253-7bfc5a7d0a3b?auto=format&fit=crop&w=1000&q=85"], variants: ["Brown", "Black"] },
  { id: "sneakers", title: "Cloudswift 3 Sneakers", category: "Style", price: 160, rating: 4.7, reviews: 416, stock: "In stock", description: "Soft landings, serious energy return, all-day comfort.", details: "Engineered for city running, the Cloudswift pairs responsive Helion foam with a breathable knit upper and a grippy rubber sole for confident movement.", images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=85", "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1000&q=85"], variants: ["US 8", "US 9", "US 10", "US 11"] },
  { id: "serum", title: "Glass Skin Radiance Serum", category: "Beauty", price: 48, rating: 4.9, reviews: 2031, stock: "In stock", description: "A daily dose of glow powered by vitamin C + niacinamide.", details: "This lightweight serum visibly brightens, smooths, and hydrates tired-looking skin. Gentle enough for everyday use and made without fragrance or essential oils.", images: ["https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1000&q=85", "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=1000&q=85"], variants: ["30 ml", "50 ml"] },
  { id: "speaker", title: "Marshall Emberton III Speaker", category: "Audio", price: 169, rating: 4.5, reviews: 723, stock: "Low stock", description: "Big, bold sound that goes wherever you do.", details: "Emberton III is compact without compromise, with room-filling sound, 32+ hours of playtime, and an IP67 dust and water-resistant design.", images: ["https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=1000&q=85", "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=1000&q=85"], variants: ["Cream", "Black"] },
  { id: "watch", title: "Seiko 5 Sports Field Watch", category: "Accessories", price: 295, rating: 4.8, reviews: 188, stock: "Out of stock", description: "A dependable automatic built for wherever the day takes you.", details: "A classic field watch with a brushed steel case, luminous hands, and an automatic movement you can see through the exhibition caseback.", images: ["https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1000&q=85", "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=85"], variants: ["One size"] },
];

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  if (name === "heart") return <svg {...common}><path d="M20.8 8.6c0 5.4-8.8 10.4-8.8 10.4S3.2 14 3.2 8.6A4.6 4.6 0 0 1 12 6.1a4.6 4.6 0 0 1 8.8 2.5Z" /></svg>;
  if (name === "cart") return <svg {...common}><circle cx="9" cy="20" r="1" /><circle cx="18" cy="20" r="1" /><path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 2-1.6L21 8H6" /></svg>;
  if (name === "x") return <svg {...common}><path d="m6 6 12 12M18 6 6 18" /></svg>;
  if (name === "plus") return <svg {...common}><path d="M12 5v14M5 12h14" /></svg>;
  if (name === "minus") return <svg {...common}><path d="M5 12h14" /></svg>;
  if (name === "arrow") return <svg {...common}><path d="M5 12h14m-6-6 6 6-6 6" /></svg>;
  if (name === "spark") return <svg {...common}><path d="m12 3 1.4 5.6L19 10l-5.6 1.4L12 17l-1.4-5.6L5 10l5.6-1.4L12 3ZM19 16l.6 2.4L22 19l-2.4.6L19 22l-.6-2.4L16 19l2.4-.6L19 16Z" /></svg>;
  return <svg {...common}><circle cx="12" cy="12" r="9" /></svg>;
}

function Stars({ rating }: { rating: number }) {
  return <span className="stars" aria-label={`${rating} out of 5 stars`}>{[1, 2, 3, 4, 5].map((star) => <span key={star} className={star <= Math.round(rating) ? "star filled" : "star"}>★</span>)}</span>;
}

export default function Home() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [seen, setSeen] = useState<string[]>([]);
  const [rejected, setRejected] = useState<string[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [drawer, setDrawer] = useState<"cart" | "wishlist" | null>(null);
  const [detail, setDetail] = useState<Product | null>(null);
  const [toast, setToast] = useState("");
  const [imageIndex, setImageIndex] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(0);

  useEffect(() => {
    const restoreSavedItems = window.setTimeout(() => {
      try {
        const storedCart = localStorage.getItem("swipe-cart");
        const storedWishlist = localStorage.getItem("swipe-wishlist");
        if (storedCart) setCart(JSON.parse(storedCart));
        if (storedWishlist) setWishlist(JSON.parse(storedWishlist));
      } catch { setToast("Couldn’t restore your saved items"); }
    }, 0);
    return () => window.clearTimeout(restoreSavedItems);
  }, []);

  useEffect(() => { localStorage.setItem("swipe-cart", JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem("swipe-wishlist", JSON.stringify(wishlist)); }, [wishlist]);
  useEffect(() => { if (!toast) return; const timer = window.setTimeout(() => setToast(""), 2400); return () => window.clearTimeout(timer); }, [toast]);

  const visibleProducts = useMemo(() => products.filter((product) => !rejected.includes(product.id)), [rejected]);
  const availableProducts = visibleProducts.filter((product) => !seen.includes(product.id));
  const current = availableProducts[0] ?? visibleProducts[0] ?? products[0];
  const next = availableProducts[1] ?? visibleProducts[1] ?? products[1];
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const isWishlisted = wishlist.some((item) => item.id === current.id);

  function showNext() { setSeen((items) => items.includes(current.id) ? items : [...items, current.id]); setDragX(0); setActiveIndex((index) => index + 1); }
  function addToCart(product: Product) {
    if (product.stock === "Out of stock") { setToast("This item is currently out of stock"); showNext(); return; }
    setCart((items) => items.some((item) => item.product.id === product.id) ? items.map((item) => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item) : [...items, { product, quantity: 1 }]);
    setToast(`${product.title} added to cart`); showNext();
  }
  function swipe(direction: "left" | "right") { if (direction === "right") addToCart(current); else { setRejected((items) => [...items, current.id]); setToast("Passed for now"); showNext(); } }
  function toggleWishlist(product: Product) { setWishlist((items) => items.some((item) => item.id === product.id) ? items.filter((item) => item.id !== product.id) : [...items, product]); setToast(isWishlisted ? "Removed from wishlist" : "Saved to wishlist"); }
  function updateQuantity(id: string, delta: number) { setCart((items) => items.map((item) => item.product.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item).filter((item) => item.quantity > 0)); }
  function onPointerDown(event: React.PointerEvent) { startX.current = event.clientX; setIsDragging(true); (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId); }
  function onPointerMove(event: React.PointerEvent) { if (isDragging) setDragX(event.clientX - startX.current); }
  function onPointerUp() { setIsDragging(false); if (Math.abs(dragX) > 50) swipe(dragX > 0 ? "right" : "left"); else setDragX(0); }
  function openDetails(product: Product) { setImageIndex(0); setDetail(product); }

  return <main className="app-shell">
    <header className="topbar">
      <div className="brand"><span className="brand-mark"><Icon name="spark" size={18} /></span><span>swyp<span className="brand-dot">.</span></span></div>
      <div className="header-actions"><button className="icon-button wishlist-trigger" onClick={() => setDrawer("wishlist")} aria-label={`Open wishlist, ${wishlist.length} items`}><Icon name="heart" size={22} />{wishlist.length > 0 && <span className="count-badge">{wishlist.length}</span>}</button><button className="cart-trigger" onClick={() => setDrawer("cart")} aria-label={`Open cart, ${cartCount} items`}><Icon name="cart" size={21} /><span>Cart</span>{cartCount > 0 && <span className="count-badge">{cartCount}</span>}</button></div>
    </header>
    <section className="intro"><div><p className="eyebrow">CURATED FOR YOU <span>✦</span></p><h1>Find your next<br /><em>favorite.</em></h1><p className="intro-copy">Swipe through things you’ll love.<br className="mobile-only" /> No endless scrolling required.</p></div><div className="deck-progress" aria-label={`${Math.min(activeIndex + 1, products.length)} of ${products.length}`}><strong>{String(Math.min(activeIndex + 1, products.length)).padStart(2, "0")}</strong><span>/ {String(products.length).padStart(2, "0")}</span></div></section>
    <section className="deck-area" aria-label="Product recommendations">
      <div className="deck-hint"><span className="hint-arrow left">←</span> swipe to discover <span className="hint-arrow">→</span></div>
      <div className="card-stack">
        <article className="product-card behind-card" aria-hidden="true"><Image src={next.images[0]} alt="" fill sizes="(max-width: 640px) 92vw, 480px" /></article>
        <article className={`product-card top-card ${dragX > 0 ? "drag-right" : dragX < 0 ? "drag-left" : ""}`} style={{ transform: `translateX(${dragX}px) rotate(${dragX / 18}deg)`, transition: isDragging ? "none" : "transform 360ms cubic-bezier(.22,1,.36,1)" }} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp} onClick={() => { if (Math.abs(dragX) < 8) openDetails(current); }}>
          <div className="swipe-label like">LIKE</div><div className="swipe-label nope">PASS</div>
          <div className="image-wrap"><Image src={current.images[0]} alt={current.title} fill priority sizes="(max-width: 640px) 92vw, 480px" /><div className="image-gradient" /><span className={`stock-badge ${current.stock.toLowerCase().replace(" ", "-")}`}>{current.stock}</span><button className={`heart-button ${isWishlisted ? "active" : ""}`} onPointerDown={(e) => e.stopPropagation()} onClick={(e) => { e.stopPropagation(); toggleWishlist(current); }} aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}><Icon name="heart" size={22} /></button><div className="image-caption"><span>{current.category}</span><span className="caption-dot">•</span><span>Tap for details</span></div></div>
          <div className="product-info"><div className="title-row"><div><h2>{current.title}</h2><div className="rating"><Stars rating={current.rating} /><span>{current.rating} ({current.reviews.toLocaleString()})</span></div></div><strong className="price">${current.price}</strong></div><p>{current.description}</p></div>
        </article>
      </div>
      <div className="deck-controls"><button className="round-control pass" onClick={() => swipe("left")} aria-label="Pass on product"><Icon name="x" size={25} /></button><button className="round-control save" onClick={() => toggleWishlist(current)} aria-label="Save product to wishlist"><Icon name="heart" size={22} /></button><button className="round-control like" onClick={() => swipe("right")} aria-label="Add product to cart"><Icon name="cart" size={22} /></button></div>
      <p className="keyboard-hint"><kbd>←</kbd> pass <span>·</span> <kbd>→</kbd> add to cart</p>
    </section>
    <section className="discovery-note"><span className="note-icon"><Icon name="spark" size={18} /></span><div><strong>A little bit of everything.</strong><p>New finds added daily, from brands worth knowing.</p></div><button className="text-button" onClick={() => { setRejected([]); setActiveIndex(0); setToast("Fresh picks are ready"); }}>Refresh <Icon name="arrow" size={16} /></button></section>
    {toast && <div className="toast" role="status"><span className="toast-check">✓</span>{toast}</div>}
    <div className="cart-float-wrap"><button className="cart-float" onClick={() => setDrawer("cart")} aria-label="Open cart"><Icon name="cart" size={24} />{cartCount > 0 && <span className="float-count">{cartCount}</span>}</button><span>Your bag</span></div>
    {detail && <div className="overlay" role="presentation" onClick={() => setDetail(null)}><section className="detail-modal" role="dialog" aria-modal="true" aria-label={detail.title} onClick={(e) => e.stopPropagation()}><button className="close-button" onClick={() => setDetail(null)} aria-label="Close product details"><Icon name="x" /></button><div className="detail-image"><Image src={detail.images[imageIndex]} alt={detail.title} fill sizes="(max-width: 640px) 92vw, 480px" /><div className="carousel-dots">{detail.images.map((_, index) => <button key={index} onClick={() => setImageIndex(index)} className={index === imageIndex ? "selected" : ""} aria-label={`View image ${index + 1}`} />)}</div></div><div className="detail-content"><span className="eyebrow">{detail.category}</span><h2>{detail.title}</h2><div className="detail-price">${detail.price}</div><div className="rating"><Stars rating={detail.rating} /><span>{detail.rating} · {detail.reviews.toLocaleString()} reviews</span></div><p>{detail.details}</p><label className="variant-label">Choose a style</label><div className="variants">{detail.variants.map((variant, index) => <button key={variant} className={index === 0 ? "selected" : ""}>{variant}</button>)}</div><button className="primary-button" disabled={detail.stock === "Out of stock"} onClick={() => { addToCart(detail); setDetail(null); }}>{detail.stock === "Out of stock" ? "Out of stock" : "Add to cart"}<Icon name="arrow" size={18} /></button></div></section></div>}
    {drawer && <div className="overlay drawer-overlay" role="presentation" onClick={() => setDrawer(null)}><aside className="drawer" role="dialog" aria-modal="true" aria-label={drawer === "cart" ? "Shopping cart" : "Wishlist"} onClick={(e) => e.stopPropagation()}><div className="drawer-header"><div className="drawer-tabs"><button className={drawer === "cart" ? "active" : ""} onClick={() => setDrawer("cart")}>Your bag <span>{cartCount}</span></button><button className={drawer === "wishlist" ? "active" : ""} onClick={() => setDrawer("wishlist")}>Wishlist <span>{wishlist.length}</span></button></div><button className="close-button" onClick={() => setDrawer(null)} aria-label="Close drawer"><Icon name="x" /></button></div>{drawer === "cart" ? <div className="drawer-content">{cart.length === 0 ? <div className="empty-state"><span><Icon name="cart" size={28} /></span><h3>Your bag is waiting.</h3><p>Swipe right on something you love to add it here.</p></div> : <><div className="drawer-items">{cart.map(({ product, quantity }) => <div className="drawer-item" key={product.id}><Image src={product.images[0]} alt="" width={72} height={72} /><div className="item-copy"><strong>{product.title}</strong><span>${product.price}</span><div className="quantity"><button onClick={() => updateQuantity(product.id, -1)} aria-label="Decrease quantity"><Icon name="minus" size={14} /></button><span>{quantity}</span><button onClick={() => updateQuantity(product.id, 1)} aria-label="Increase quantity"><Icon name="plus" size={14} /></button></div></div><button className="remove-button" onClick={() => updateQuantity(product.id, -quantity)} aria-label={`Remove ${product.title}`}><Icon name="x" size={16} /></button></div>)}</div><div className="drawer-footer"><div className="subtotal"><span>Subtotal</span><strong>${subtotal.toFixed(2)}</strong></div><button className="primary-button">Checkout <Icon name="arrow" size={18} /></button><small>Taxes and shipping calculated at checkout.</small></div></>}</div> : <div className="drawer-content">{wishlist.length === 0 ? <div className="empty-state"><span><Icon name="heart" size={28} /></span><h3>Save for later.</h3><p>Tap the heart on any product to build your wishlist.</p></div> : <div className="wishlist-grid">{wishlist.map((product) => <div className="wishlist-item" key={product.id}><div className="wishlist-image"><Image src={product.images[0]} alt={product.title} fill sizes="150px" /></div><strong>{product.title}</strong><span>${product.price}</span><div><button onClick={() => addToCart(product)}>Add to bag</button><button aria-label={`Remove ${product.title} from wishlist`} onClick={() => toggleWishlist(product)}><Icon name="x" size={14} /></button></div></div>)}</div>}</div>}</aside></div>}
  </main>;
}
