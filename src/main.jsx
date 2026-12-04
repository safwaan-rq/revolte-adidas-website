import React, { useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowRight, ChevronDown, Heart, Menu, Minus, Plus, Search, ShoppingBag, Trash2, UserRound, X } from 'lucide-react'
import './styles.css'

const products = [
  { id: 1, name: 'Samba OG Shoes', price: '$100', category: 'Originals', color: 'Cloud White / Core Black', image: 'https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=900&q=85', badge: 'Best Seller' },
  { id: 2, name: 'Gazelle Indoor Shoes', price: '$120', category: 'Originals', color: 'Collegiate Green / Gum', image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=85' },
  { id: 3, name: 'Campus 00s Shoes', price: '$110', category: 'Originals', color: 'Grey Six / Off White', image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=900&q=85', badge: 'New' },
  { id: 4, name: 'Ultraboost 5X Shoes', price: '$180', category: 'Running', color: 'Core Black / Lucid Lemon', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85' },
  { id: 5, name: 'Adizero Adios Pro 3', price: '$250', category: 'Running', color: 'Cloud White / Solar Red', image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=900&q=85' },
  { id: 6, name: 'Forum Low Shoes', price: '$110', category: 'Originals', color: 'Footwear White / Blue', image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=85' },
]

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('All shoes')
  const [favorites, setFavorites] = useState([])
  const [cartItems, setCartItems] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [notice, setNotice] = useState('')

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 850)
    return () => window.clearTimeout(timer)
  }, [])

  const filteredProducts = useMemo(() => products.filter((product) => {
    const matchesCategory = activeCategory === 'All shoes' || product.category === activeCategory
    const matchesQuery = product.name.toLowerCase().includes(query.toLowerCase())
    return matchesCategory && matchesQuery
  }), [activeCategory, query])

  function toggleFavorite(id) {
    setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
  }

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)
  const cartTotal = cartItems.reduce((total, item) => total + Number(item.price.replace('$', '')) * item.quantity, 0)

  function addToCart(product) {
    setCartItems((current) => {
      const existing = current.find((item) => item.id === product.id)
      if (existing) return current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
      return [...current, { ...product, quantity: 1 }]
    })
    setNotice(`${product.name} added to your bag`)
    window.setTimeout(() => setNotice(''), 2400)
  }

  function updateQuantity(id, delta) {
    setCartItems((current) => current.flatMap((item) => item.id === id
      ? item.quantity + delta > 0 ? [{ ...item, quantity: item.quantity + delta }] : []
      : [item]))
  }

  if (isLoading) return <div className="site-loader" role="status" aria-label="Loading adidas storefront"><div className="loader-brand">adidas<span className="brand-mark">◼</span></div><div className="loader-bar"><span /></div></div>

  return (
    <div className="app-shell">
      <div className="announcement">FREE STANDARD SHIPPING & RETURNS <span>•</span> JOIN THE CREW FOR 15% OFF</div>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="adidas home">adidas<span className="brand-mark">◼</span></a>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Primary navigation">
          {['New & trending', 'Men', 'Women', 'Kids', 'Sports', 'Sale'].map((item) => <a href="#shop" key={item} onClick={() => setMenuOpen(false)}>{item}</a>)}
        </nav>
        <div className="header-actions">
          <label className="search-box">
            <Search size={18} strokeWidth={2.2} />
            <input aria-label="Search products" placeholder="Search" value={query} onChange={(event) => setQuery(event.target.value)} />
          </label>
          <button className="icon-button hide-mobile" aria-label="Account"><UserRound size={21} /></button>
          <button className="icon-button hide-mobile" aria-label="Favorites"><Heart size={21} /></button>
          <button className="bag-button" aria-label={`${cartCount} items in bag`} onClick={() => setCartOpen(true)}><ShoppingBag size={21} /><span>{cartCount}</span></button>
          <button className="menu-button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={24} /> : <Menu size={24} />}</button>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">THE 2025 COLLECTION</p>
            <h1>Made to<br /><em>move.</em></h1>
            <p className="hero-description">From the city streets to your next finish line, step into a new season of iconic design and unstoppable comfort.</p>
            <a className="button button-dark" href="#shop">Shop the collection <ArrowRight size={18} /></a>
          </div>
          <div className="hero-image-wrap">
            <div className="hero-circle">adidas<br /><strong>ORIGINALS</strong></div>
            <img className="hero-image" src="https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&w=1400&q=90" alt="Person wearing white and black adidas sneakers" />
            <div className="hero-caption"><span>01</span><span>STREET / EVERYDAY</span></div>
          </div>
        </section>

        <section className="brand-strip" aria-label="Shop by collection">
          <a href="#shop">adidas Originals <ArrowRight size={17} /></a>
          <a href="#shop">Running <ArrowRight size={17} /></a>
          <a href="#shop">Sportswear <ArrowRight size={17} /></a>
          <a href="#shop">adidas by Stella <ArrowRight size={17} /></a>
        </section>

        <section className="shop-section" id="shop">
          <div className="section-heading">
            <div><p className="eyebrow">FIND YOUR PAIR</p><h2>Featured shoes</h2></div>
            <a className="text-link" href="#shop">View all shoes <ArrowRight size={18} /></a>
          </div>
          <div className="filters">
            <div className="category-tabs">{['All shoes', 'Originals', 'Running'].map((category) => <button className={activeCategory === category ? 'active' : ''} onClick={() => setActiveCategory(category)} key={category}>{category}</button>)}</div>
            <button className="sort-button">Sort by <strong>Featured</strong><ChevronDown size={16} /></button>
          </div>
          <div className="product-grid">
            {filteredProducts.map((product) => <article className="product-card" key={product.id}>
              <div className="product-image-wrap">
                {product.badge && <span className="product-badge">{product.badge}</span>}
                <button className={favorites.includes(product.id) ? 'favorite active' : 'favorite'} onClick={() => toggleFavorite(product.id)} aria-label={`Favorite ${product.name}`}><Heart size={19} fill={favorites.includes(product.id) ? 'currentColor' : 'none'} /></button>
                <img src={product.image} alt={product.name} />
                <button className="quick-add" onClick={() => addToCart(product)}>Quick add <ArrowRight size={15} /></button>
              </div>
              <div className="product-info"><div><h3>{product.name}</h3><p>{product.category} · {product.color}</p></div><strong>{product.price}</strong></div>
            </article>)}
          </div>
          {filteredProducts.length === 0 && <div className="empty-state"><h3>No shoes found</h3><p>Try a different search or category.</p></div>}
        </section>

        <section className="statement-section"><p className="eyebrow">OUR PURPOSE</p><h2>Through sport, we have the power to change lives.</h2><a className="button button-light" href="#shop">Explore adidas <ArrowRight size={18} /></a></section>
      </main>

      <footer className="site-footer"><div className="footer-brand">adidas<span className="brand-mark">◼</span></div><p>Impossible is nothing.</p><div className="footer-links"><a href="#shop">Privacy</a><a href="#shop">Terms</a><a href="#shop">Help</a></div><span className="copyright">© 2025 adidas</span></footer>
      {notice && <div className="toast" role="status">{notice}<span>✓</span></div>}
      {cartOpen && <div className="cart-layer">
        <button className="cart-overlay" aria-label="Close shopping bag" onClick={() => setCartOpen(false)} />
        <aside className="cart-drawer" aria-label="Shopping bag">
          <div className="cart-header"><div><p className="eyebrow">YOUR SELECTION</p><h2>Shopping bag <span>({cartCount})</span></h2></div><button className="drawer-close" aria-label="Close shopping bag" onClick={() => setCartOpen(false)}><X size={22} /></button></div>
          {cartItems.length === 0 ? <div className="cart-empty"><ShoppingBag size={34} strokeWidth={1.5} /><h3>Your bag is empty</h3><p>Find your next pair and it will show up here.</p><button className="button button-dark" onClick={() => setCartOpen(false)}>Continue shopping <ArrowRight size={17} /></button></div> : <>
            <div className="cart-items">{cartItems.map((item) => <div className="cart-item" key={item.id}><img src={item.image} alt={item.name} /><div className="cart-item-details"><div className="cart-item-heading"><div><h3>{item.name}</h3><p>{item.color}</p></div><strong>{item.price}</strong></div><div className="cart-item-actions"><div className="quantity-control"><button aria-label={`Decrease ${item.name} quantity`} onClick={() => updateQuantity(item.id, -1)}><Minus size={13} /></button><span>{item.quantity}</span><button aria-label={`Increase ${item.name} quantity`} onClick={() => updateQuantity(item.id, 1)}><Plus size={13} /></button></div><button className="remove-item" aria-label={`Remove ${item.name}`} onClick={() => updateQuantity(item.id, -item.quantity)}><Trash2 size={15} /></button></div></div></div>)}</div>
            <div className="cart-summary"><div><span>Subtotal</span><strong>${cartTotal.toFixed(2)}</strong></div><p>Taxes and shipping calculated at checkout.</p><button className="button button-dark checkout-button">Checkout <ArrowRight size={17} /></button></div>
          </>}
        </aside>
      </div>}
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)
