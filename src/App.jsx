import React, { useMemo, useState } from "react";
import {
  Menu, X, ShoppingBag, Search, ArrowRight, Star, Plus, Minus,
  Truck, RotateCcw, ShieldCheck, Heart, Trash2, Globe, Share2
} from "lucide-react";

const products = [
  { id: 1, name: "Precision Angled Sash", category: "Angles", price: 18, oldPrice: 22, rating: 4.9, reviews: 128, badge: "Bestseller", color: "Rosewood", image: "https://images.unsplash.com/photo-1580136579312-94651dfd596d?auto=format&fit=crop&w=900&q=85" },
  { id: 2, name: "Soft Blend Detail Brush", category: "Detail", price: 12, rating: 4.8, reviews: 94, badge: "New", color: "Natural", image: "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=900&q=85" },
  { id: 3, name: "Wall Finish Roller Set", category: "Rollers", price: 28, oldPrice: 34, rating: 4.7, reviews: 76, badge: "Save 18%", color: "Walnut", image: "https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?auto=format&fit=crop&w=900&q=85" },
  { id: 4, name: "Studio Round Set", category: "Round", price: 32, rating: 5.0, reviews: 61, badge: "Artist favorite", color: "Birch", image: "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?auto=format&fit=crop&w=900&q=85" },
  { id: 5, name: "Professional Flat Brush", category: "Flat", price: 16, rating: 4.8, reviews: 112, badge: "Pro grade", color: "Rosewood", image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=900&q=85" },
  { id: 6, name: "Mini Detail Trio", category: "Detail", price: 24, rating: 4.9, reviews: 88, badge: "Value set", color: "Natural", image: "https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?auto=format&fit=crop&w=900&q=85" },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [favorites, setFavorites] = useState([]);

  const filteredProducts = useMemo(() => products.filter((product) => {
    const matchesCategory = category === "All" || product.category === category;
    const matchesQuery = product.name.toLowerCase().includes(query.toLowerCase()) || product.category.toLowerCase().includes(query.toLowerCase());
    return matchesCategory && matchesQuery;
  }), [category, query]);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const addToCart = (product) => {
    setCart((current) => {
      const found = current.find((item) => item.id === product.id);
      return found
        ? current.map((item) => item.id === product.id ? { ...item, qty: item.qty + 1 } : item)
        : [...current, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart((current) => current
      .map((item) => item.id === id ? { ...item, qty: item.qty + delta } : item)
      .filter((item) => item.qty > 0));
  };

  const toggleFavorite = (id) => setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);

  return (
    <div className="store-shell">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@600;700;800&display=swap');
        :root { --ink:#18352e; --forest:#23483d; --sage:#7e9a82; --cream:#f8f7f2; --sand:#ece9df; --line:#dfe5dc; --orange:#ed7d4b; }
        * { box-sizing:border-box; }
        html { scroll-behavior:smooth; }
        body { margin:0; background:var(--cream); color:var(--ink); font-family:'DM Sans',sans-serif; }
        button,a,input { font:inherit; }
        button,a { -webkit-tap-highlight-color:transparent; }
        .store-shell { min-height:100vh; overflow:hidden; }
        .announcement { height:34px; background:#dfeadf; color:#315245; display:flex; align-items:center; justify-content:center; font-size:12px; letter-spacing:.05em; }
        .header { height:78px; background:rgba(248,247,242,.96); border-bottom:1px solid var(--line); position:sticky; top:0; z-index:40; backdrop-filter:blur(12px); }
        .nav-wrap { max-width:1280px; height:100%; margin:auto; padding:0 32px; display:flex; align-items:center; justify-content:space-between; }
        .brand { display:flex; align-items:center; gap:11px; text-decoration:none; color:var(--ink); }
        .brand-mark { width:38px; height:38px; border:2px solid var(--forest); border-radius:50%; display:grid; place-items:center; position:relative; }
        .brand-mark:before { content:''; width:17px; height:17px; border:2px solid var(--forest); border-radius:50% 50% 45% 45%; transform:rotate(-45deg); }
        .brand-name { font-family:'Manrope',sans-serif; font-size:21px; font-weight:800; letter-spacing:-.04em; }
        .nav-links { display:flex; align-items:center; gap:34px; }
        .nav-links a { color:var(--ink); text-decoration:none; font-size:14px; font-weight:600; }
        .nav-actions { display:flex; align-items:center; gap:8px; }
        .icon-btn { width:42px; height:42px; border:0; background:transparent; color:var(--ink); border-radius:50%; display:grid; place-items:center; cursor:pointer; position:relative; }
        .icon-btn:hover { background:#edf1e9; }
        .cart-count { position:absolute; right:2px; top:1px; width:17px; height:17px; border-radius:50%; background:var(--orange); color:white; font-size:10px; display:grid; place-items:center; }
        .menu-btn { display:none; }
        .hero { max-width:1280px; min-height:590px; margin:0 auto; padding:38px 32px 52px; display:grid; grid-template-columns:44% 56%; align-items:center; }
        .hero-copy { padding:25px 30px 25px 0; position:relative; z-index:2; }
        .eyebrow { color:#6f8d72; text-transform:uppercase; letter-spacing:.18em; font-size:12px; font-weight:700; margin-bottom:18px; }
        .hero h1 { font-family:'Manrope',sans-serif; font-size:clamp(48px,5.7vw,82px); line-height:.99; letter-spacing:-.065em; margin:0 0 24px; max-width:650px; }
        .hero h1 em { font-style:normal; color:#7e9a82; }
        .hero-copy > p { color:#60716b; font-size:17px; line-height:1.7; max-width:500px; margin:0 0 30px; }
        .primary-btn { height:52px; border:0; border-radius:3px; background:var(--forest); color:white; padding:0 24px; display:inline-flex; align-items:center; gap:22px; text-decoration:none; font-weight:700; cursor:pointer; }
        .primary-btn:hover { background:#18372f; }
        .hero-art { height:500px; position:relative; }
        .hero-image { position:absolute; inset:0 0 0 70px; border-radius:200px 200px 20px 20px; overflow:hidden; background:#dde5d8; }
        .hero-image img { width:100%; height:100%; object-fit:cover; filter:saturate(.72) contrast(.92); }
        .paint-chip { position:absolute; left:16px; bottom:48px; width:128px; height:128px; border-radius:50%; background:#edb16f; border:10px solid #f8f7f2; box-shadow:0 14px 40px rgba(39,68,58,.14); display:grid; place-items:center; transform:rotate(-8deg); }
        .paint-chip:after { content:'AXIS'; color:#fff9ed; font-family:'Manrope'; font-weight:800; letter-spacing:.12em; }
        .benefits { border-top:1px solid var(--line); border-bottom:1px solid var(--line); }
        .benefit-grid { max-width:1280px; margin:auto; display:grid; grid-template-columns:repeat(3,1fr); padding:23px 32px; }
        .benefit { display:flex; align-items:center; justify-content:center; gap:12px; border-right:1px solid var(--line); color:#53665f; font-size:13px; }
        .benefit:last-child { border-right:0; }
        .benefit strong { display:block; color:var(--ink); font-size:13px; }
        .section { max-width:1280px; margin:auto; padding:82px 32px; }
        .section-head { display:flex; align-items:end; justify-content:space-between; margin-bottom:30px; }
        .section-head h2 { font-family:'Manrope'; font-size:38px; letter-spacing:-.05em; margin:5px 0 0; }
        .filters { display:flex; align-items:center; gap:8px; flex-wrap:wrap; }
        .filter { border:1px solid var(--line); background:white; color:#5e7069; height:40px; padding:0 16px; border-radius:30px; cursor:pointer; font-size:13px; }
        .filter.active { background:var(--forest); border-color:var(--forest); color:white; }
        .search-box { width:210px; height:42px; display:flex; align-items:center; gap:8px; border-bottom:1px solid #aebaae; }
        .search-box input { width:100%; border:0; outline:0; background:transparent; color:var(--ink); }
        .product-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:22px; }
        .product-card { background:#fff; border:1px solid #e7e9e2; position:relative; }
        .product-image { height:340px; background:#edf0e8; overflow:hidden; position:relative; }
        .product-image img { width:100%; height:100%; object-fit:cover; transition:transform .5s ease; filter:saturate(.72); }
        .product-card:hover .product-image img { transform:scale(1.035); }
        .badge { position:absolute; left:14px; top:14px; background:#f8f7f2; color:#567060; height:28px; display:flex; align-items:center; padding:0 10px; border-radius:20px; font-size:11px; font-weight:700; }
        .heart { position:absolute; right:12px; top:12px; background:rgba(255,255,255,.92); }
        .heart.active { color:#db6d55; }
        .product-info { padding:18px 18px 20px; }
        .product-category { color:#91a096; font-size:11px; text-transform:uppercase; letter-spacing:.12em; }
        .product-name-row { display:flex; justify-content:space-between; align-items:start; gap:12px; margin:7px 0 10px; }
        .product-name-row h3 { font-family:'Manrope'; font-size:17px; margin:0; letter-spacing:-.02em; }
        .rating { display:flex; align-items:center; gap:4px; color:#728178; font-size:12px; white-space:nowrap; }
        .price-row { display:flex; align-items:center; justify-content:space-between; }
        .price { font-weight:800; font-size:17px; }
        .old-price { color:#abb5af; text-decoration:line-through; margin-left:7px; font-weight:400; }
        .add-btn { width:42px; height:42px; border:0; background:var(--forest); color:white; display:grid; place-items:center; cursor:pointer; }
        .add-btn:hover { background:var(--orange); }
        .story { background:#e9ede4; }
        .story-inner { max-width:1280px; margin:auto; min-height:480px; display:grid; grid-template-columns:52% 48%; }
        .story-image img { width:100%; height:100%; object-fit:cover; filter:saturate(.65); }
        .story-copy { display:flex; flex-direction:column; justify-content:center; padding:60px 10% 60px 12%; }
        .story-copy h2 { font-family:'Manrope'; font-size:44px; line-height:1.08; letter-spacing:-.055em; margin:10px 0 20px; }
        .story-copy p { color:#637469; line-height:1.75; }
        .text-link { color:var(--ink); text-decoration:none; border-bottom:1px solid var(--ink); width:max-content; margin-top:15px; padding-bottom:5px; font-weight:700; }
        .newsletter { background:var(--forest); color:white; }
        .newsletter-inner { max-width:1280px; margin:auto; padding:58px 32px; display:flex; align-items:center; justify-content:space-between; gap:30px; }
        .newsletter h2 { font-family:'Manrope'; font-size:32px; margin:5px 0 0; }
        .newsletter-form { display:flex; width:min(480px,45%); border-bottom:1px solid rgba(255,255,255,.5); }
        .newsletter-form input { flex:1; height:48px; border:0; background:transparent; color:white; outline:none; }
        .newsletter-form input::placeholder { color:#c7d2cc; }
        .newsletter-form button { border:0; background:transparent; color:white; cursor:pointer; }
        footer { max-width:1280px; margin:auto; padding:48px 32px 28px; }
        .footer-grid { display:grid; grid-template-columns:2fr 1fr 1fr 1fr; gap:40px; }
        .footer-col h4 { margin:0 0 16px; font-size:13px; }
        .footer-col a { display:block; color:#718078; text-decoration:none; margin:9px 0; font-size:13px; }
        .socials { display:flex; gap:8px; margin-top:20px; }
        .footer-bottom { border-top:1px solid var(--line); margin-top:38px; padding-top:22px; display:flex; justify-content:space-between; color:#8b9891; font-size:12px; }
        .drawer-overlay { position:fixed; inset:0; background:rgba(24,53,46,.24); z-index:60; }
        .cart-drawer { position:fixed; z-index:61; right:0; top:0; width:min(420px,100%); height:100vh; background:#fbfaf6; padding:24px; display:flex; flex-direction:column; box-shadow:-20px 0 50px rgba(24,53,46,.12); }
        .drawer-head { display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--line); padding-bottom:18px; }
        .drawer-head h2 { font-family:'Manrope'; margin:0; }
        .cart-items { flex:1; overflow:auto; }
        .cart-item { display:grid; grid-template-columns:78px 1fr auto; gap:14px; padding:18px 0; border-bottom:1px solid var(--line); }
        .cart-item img { width:78px; height:78px; object-fit:cover; }
        .cart-item-name { font-weight:700; font-size:14px; }
        .qty { display:flex; align-items:center; gap:10px; margin-top:12px; }
        .qty button { width:28px; height:28px; border:1px solid var(--line); background:white; cursor:pointer; }
        .remove-btn { border:0; background:transparent; color:#9ba69f; cursor:pointer; }
        .cart-footer { border-top:1px solid var(--line); padding-top:16px; }
        .subtotal { display:flex; justify-content:space-between; font-weight:800; margin-bottom:14px; }
        .checkout { width:100%; justify-content:center; }
        .empty-cart { color:#7b8982; text-align:center; padding:60px 20px; }
        @media (max-width:900px) {
          .nav-links { display:none; }.menu-btn { display:grid; }.nav-wrap { padding:0 20px; }.header { height:68px; }
          .nav-links.mobile-open { display:flex; position:absolute; left:0; right:0; top:68px; background:#fbfaf6; flex-direction:column; align-items:start; gap:18px; padding:22px 20px; border-bottom:1px solid var(--line); }
          .hero { grid-template-columns:1fr; padding:30px 20px 45px; }.hero-copy { padding:20px 0 28px; }.hero h1 { font-size:52px; }.hero-art { height:420px; }.hero-image { left:45px; }
          .benefit-grid { padding:18px 20px; }.benefit { text-align:center; flex-direction:column; }.benefit span { display:none; }
          .section { padding:58px 20px; }.section-head { align-items:start; flex-direction:column; gap:18px; }.product-grid { grid-template-columns:repeat(2,1fr); }.product-image { height:300px; }
          .story-inner { grid-template-columns:1fr; }.story-image { height:400px; }.story-copy { padding:50px 20px; }
          .newsletter-inner { padding:45px 20px; flex-direction:column; align-items:start; }.newsletter-form { width:100%; }.footer-grid { grid-template-columns:1fr 1fr; } footer { padding:40px 20px 24px; }
        }
        @media (max-width:560px) {
          .announcement { font-size:10px; }.brand-name { font-size:18px; }.brand-mark { width:34px; height:34px; }.nav-actions .search-action { display:none; }
          .hero { min-height:auto; }.hero h1 { font-size:46px; }.hero-copy > p { font-size:15px; }.hero-art { height:340px; }.hero-image { left:28px; }.paint-chip { width:100px; height:100px; left:0; bottom:18px; }
          .benefit-grid { grid-template-columns:1fr; gap:14px; }.benefit { border-right:0; border-bottom:1px solid var(--line); padding-bottom:14px; }.benefit:last-child { border-bottom:0; padding-bottom:0; }
          .search-box { width:100%; }.filters { width:100%; }.filter { padding:0 12px; }.product-grid { grid-template-columns:1fr; }.product-image { height:330px; }.section-head h2 { font-size:32px; }
          .story-image { height:320px; }.story-copy h2 { font-size:36px; }.footer-grid { grid-template-columns:1fr 1fr; }.footer-grid > div:first-child { grid-column:1/-1; }.footer-bottom { flex-direction:column; gap:8px; }
        }
      `}</style>

      <div className="announcement">Complimentary shipping on orders over $75 · Easy 30-day returns</div>
      <header className="header">
        <div className="nav-wrap">
          <a href="#" className="brand" aria-label="Axis Brushes home"><span className="brand-mark" /><span className="brand-name">AXIS BRUSHES</span></a>
          <nav className={`nav-links ${menuOpen ? "mobile-open" : ""}`}>
            <a href="#shop" onClick={() => setMenuOpen(false)}>Shop</a>
            <a href="#collections" onClick={() => setMenuOpen(false)}>Collections</a>
            <a href="#story" onClick={() => setMenuOpen(false)}>Our Story</a>
            <a href="#journal" onClick={() => setMenuOpen(false)}>Journal</a>
          </nav>
          <div className="nav-actions">
            <button className="icon-btn search-action" aria-label="Search" onClick={() => document.querySelector("#shop")?.scrollIntoView()}><Search size={20} /></button>
            <button className="icon-btn" aria-label="Shopping bag" onClick={() => setCartOpen(true)}><ShoppingBag size={20} />{cartCount > 0 && <span className="cart-count">{cartCount}</span>}</button>
            <button className="icon-btn menu-btn" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={21} /> : <Menu size={21} />}</button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero" id="collections">
          <div className="hero-copy">
            <div className="eyebrow">Tools for every surface</div>
            <h1>Better tools.<br /><em>Beautiful</em> finishes.</h1>
            <p>Thoughtfully crafted brushes for confident painters, from the first careful stroke to the final detail.</p>
            <a className="primary-btn" href="#shop">Shop the collection <ArrowRight size={18} /></a>
          </div>
          <div className="hero-art">
            <div className="hero-image"><img src="https://images.unsplash.com/photo-1561839561-b13bcfe95249?auto=format&fit=crop&w=1200&q=90" alt="Painted interior with artisan paint brushes" /></div>
            <div className="paint-chip" />
          </div>
        </section>

        <div className="benefits"><div className="benefit-grid">
          <div className="benefit"><Truck size={21} /><div><strong>Free shipping</strong><span>On orders over $75</span></div></div>
          <div className="benefit"><RotateCcw size={21} /><div><strong>Easy returns</strong><span>30 days, no questions</span></div></div>
          <div className="benefit"><ShieldCheck size={21} /><div><strong>Built to last</strong><span>Quality guaranteed</span></div></div>
        </div></div>

        <section className="section" id="shop">
          <div className="section-head">
            <div><div className="eyebrow">The workshop</div><h2>Shop best sellers</h2></div>
            <div className="filters">
              {["All", "Flat", "Angles", "Detail", "Rollers", "Round"].map((item) => <button key={item} className={`filter ${category === item ? "active" : ""}`} onClick={() => setCategory(item)}>{item}</button>)}
              <div className="search-box"><Search size={16} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search brushes" /></div>
            </div>
          </div>
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                  <span className="badge">{product.badge}</span>
                  <button className={`icon-btn heart ${favorites.includes(product.id) ? "active" : ""}`} onClick={() => toggleFavorite(product.id)} aria-label="Favorite"><Heart size={18} fill={favorites.includes(product.id) ? "currentColor" : "none"} /></button>
                </div>
                <div className="product-info">
                  <span className="product-category">{product.category} · {product.color}</span>
                  <div className="product-name-row"><h3>{product.name}</h3><span className="rating"><Star size={12} fill="#edb16f" color="#edb16f" /> {product.rating} <small>({product.reviews})</small></span></div>
                  <div className="price-row"><div className="price">${product.price}{product.oldPrice && <span className="old-price">${product.oldPrice}</span>}</div><button className="add-btn" onClick={() => addToCart(product)} aria-label={`Add ${product.name} to cart`}><Plus size={20} /></button></div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="story" id="story"><div className="story-inner">
          <div className="story-image"><img src="https://images.unsplash.com/photo-1577083288073-40892c0860a4?auto=format&fit=crop&w=1200&q=85" alt="Artist carefully painting in a bright studio" /></div>
          <div className="story-copy"><div className="eyebrow">Made for better painting</div><h2>Small details make the whole room.</h2><p>We create purposeful tools with balanced handles, responsive bristles and finishes that help every stroke feel controlled. Designed for professionals, loved by weekend makers.</p><a className="text-link" href="#">Discover our process <ArrowRight size={14} style={{ verticalAlign:"middle", marginLeft:6 }} /></a></div>
        </div></section>

        <section className="newsletter" id="journal"><div className="newsletter-inner">
          <div><div className="eyebrow" style={{ color:"#b9cabf" }}>From the studio</div><h2>Fresh color, useful advice.</h2></div>
          <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}><input type="email" placeholder="Email address" /><button type="submit"><ArrowRight size={22} /></button></form>
        </div></section>
      </main>

      <footer>
        <div className="footer-grid">
          <div className="footer-col"><a href="#" className="brand"><span className="brand-mark" /><span className="brand-name">AXIS BRUSHES</span></a><p style={{ color:"#718078", maxWidth:280, lineHeight:1.7, fontSize:13 }}>Tools with purpose, designed for beautiful finishes and everyday makers.</p><div className="socials"><button className="icon-btn" aria-label="Website"><Globe size={17} /></button><button className="icon-btn" aria-label="Share"><Share2 size={17} /></button></div></div>
          <div className="footer-col"><h4>Shop</h4><a href="#shop">All brushes</a><a href="#shop">Brush sets</a><a href="#shop">Rollers</a><a href="#shop">Gift cards</a></div>
          <div className="footer-col"><h4>Help</h4><a href="#">Shipping</a><a href="#">Returns</a><a href="#">Care guide</a><a href="#">Contact</a></div>
          <div className="footer-col"><h4>Company</h4><a href="#story">Our story</a><a href="#">Materials</a><a href="#journal">Journal</a><a href="#">Stockists</a></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Axis Brushes</span><span>Privacy · Terms · Accessibility</span></div>
      </footer>

      {cartOpen && <><div className="drawer-overlay" onClick={() => setCartOpen(false)} /><aside className="cart-drawer">
        <div className="drawer-head"><h2>Your bag ({cartCount})</h2><button className="icon-btn" onClick={() => setCartOpen(false)}><X size={20} /></button></div>
        <div className="cart-items">
          {cart.length === 0 ? <div className="empty-cart"><ShoppingBag size={34} style={{ opacity:.35 }} /><p>Your bag is empty.</p></div> : cart.map((item) => <div className="cart-item" key={item.id}><img src={item.image} alt="" /><div><div className="cart-item-name">{item.name}</div><div style={{ color:"#87948d", fontSize:12, marginTop:5 }}>${item.price}</div><div className="qty"><button onClick={() => updateQty(item.id, -1)}><Minus size={13} /></button><span>{item.qty}</span><button onClick={() => updateQty(item.id, 1)}><Plus size={13} /></button></div></div><button className="remove-btn" onClick={() => setCart((current) => current.filter((i) => i.id !== item.id))}><Trash2 size={16} /></button></div>)}
        </div>
        {cart.length > 0 && <div className="cart-footer"><div className="subtotal"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div><button className="primary-btn checkout">Checkout <ArrowRight size={17} /></button></div>}
      </aside></>}
    </div>
  );
}

export default App;
