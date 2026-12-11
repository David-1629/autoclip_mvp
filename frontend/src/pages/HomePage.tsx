import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './HomePage.css'

const products = [
  {
    name: 'Etoile Heart Necklace',
    category: 'Necklaces',
    price: '$68',
    image: '/moly-heart.svg',
  },
  {
    name: 'Pearl Drop Pendant',
    category: 'Pearls',
    price: '$84',
    image: '/moly-pearl.svg',
  },
  {
    name: 'Golden Eternity Ring',
    category: 'Rings',
    price: '$74',
    image: '/moly-ring.svg',
  },
]

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>
)

const BagIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></svg>
)

type DialogName = 'search' | 'bag' | 'collection' | null

const HomePage: React.FC = () => {
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [dialog, setDialog] = useState<DialogName>(null)
  const [favorites, setFavorites] = useState<string[]>([])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDialog(null)
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  useEffect(() => {
    document.body.style.overflow = dialog ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [dialog])

  const toggleFavorite = (name: string) => {
    setFavorites((current) =>
      current.includes(name)
        ? current.filter((item) => item !== name)
        : [...current, name]
    )
  }

  const closeMenu = () => setMenuOpen(false)

  return (
    <main className="moly-page">
      <nav className="moly-nav" aria-label="Main navigation">
        <button className="moly-brand moly-brand-button" type="button" onClick={() => navigate('/')} aria-label="Moly home">
          <span className="moly-brand-mark">M</span>
          <span>MOLY</span>
        </button>

        <button
          className="moly-menu-button"
          type="button"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          aria-controls="moly-mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span />
        </button>

        <div
          className={`moly-nav-links ${menuOpen ? 'is-open' : ''}`}
          id="moly-mobile-navigation"
        >
          <a href="#collection" onClick={closeMenu}>Collection</a>
          <a href="#story" onClick={closeMenu}>Our story</a>
          <a href="#gifts" onClick={closeMenu}>Gifts</a>
          <button type="button" onClick={() => { closeMenu(); setDialog('search') }}>Search</button>
          <button type="button" onClick={() => { closeMenu(); setDialog('bag') }}>Shopping bag</button>
        </div>

        <div className="moly-nav-actions">
          <button type="button" aria-label="Search" onClick={() => setDialog('search')}><SearchIcon /></button>
          <button type="button" aria-label="Shopping bag" onClick={() => setDialog('bag')}><BagIcon /><span>0</span></button>
          <button className="moly-admin-link" type="button" onClick={() => navigate('/settings')}>Studio</button>
        </div>
      </nav>

      <section className="moly-hero">
        <div className="moly-hero-copy">
          <p className="moly-eyebrow"><span /> New collection 2026</p>
          <h1>Jewelry with<br/><em>a tender soul.</em></h1>
          <p className="moly-hero-text">
            Delicate pieces made to hold your stories, celebrate your everyday,
            and stay close to the heart.
          </p>
          <div className="moly-hero-actions">
            <a className="moly-primary-button" href="#collection">Shop the collection</a>
            <a className="moly-text-button" href="#story">Discover Moly <span>↗</span></a>
          </div>
        </div>

        <div className="moly-hero-visual">
          <div className="moly-hero-frame">
            <img
              src="/moly-hero.svg"
              alt="Gold jewelry arranged on a soft neutral surface"
            />
          </div>
          <div className="moly-float-card moly-float-card-top">
            <span className="moly-heart">♡</span>
            <div><strong>Made to cherish</strong><small>Everyday elegance</small></div>
          </div>
          <div className="moly-float-card moly-float-card-bottom">
            <span>925</span>
            <div><strong>Sterling silver</strong><small>18k gold finish</small></div>
          </div>
        </div>
      </section>

      <section className="moly-marquee" aria-label="Brand qualities">
        <span>Timeless design</span><b>✦</b>
        <span>Thoughtful details</span><b>✦</b>
        <span>Made for every day</span><b>✦</b>
        <span>Gift-ready packaging</span>
      </section>

      <section className="moly-collection" id="collection">
        <div className="moly-section-heading">
          <div>
            <p className="moly-eyebrow"><span /> Curated for you</p>
            <h2>Our favorites</h2>
          </div>
          <button className="moly-text-button" type="button" onClick={() => setDialog('collection')}>View all pieces <span>→</span></button>
        </div>

        <div className="moly-product-grid">
          {products.map((product, index) => (
            <article className="moly-product-card" key={product.name}>
              <div className="moly-product-image">
                <img src={product.image} alt={product.name} />
                {index === 0 && <span className="moly-badge">Best seller</span>}
                <button
                  type="button"
                  aria-label={`${favorites.includes(product.name) ? 'Remove' : 'Add'} ${product.name} ${favorites.includes(product.name) ? 'from' : 'to'} favorites`}
                  aria-pressed={favorites.includes(product.name)}
                  onClick={() => toggleFavorite(product.name)}
                >
                  {favorites.includes(product.name) ? '♥' : '♡'}
                </button>
              </div>
              <div className="moly-product-info">
                <div><p>{product.category}</p><h3>{product.name}</h3></div>
                <strong>{product.price}</strong>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="moly-story" id="story">
        <div className="moly-story-image">
          <img
            src="/moly-ring.svg"
            alt="Gold ring displayed in a jewelry setting"
          />
        </div>
        <div className="moly-story-copy">
          <p className="moly-eyebrow"><span /> The Moly feeling</p>
          <h2>Small details.<br/><em>Deep meaning.</em></h2>
          <p>
            We create modern heirlooms with warm metals, gentle curves, and just
            enough sparkle. Beautiful alone, even more personal when they become yours.
          </p>
          <a className="moly-primary-button moly-primary-button-dark" href="#gifts">Explore the story</a>
        </div>
      </section>

      <section className="moly-gifts" id="gifts">
        <p className="moly-eyebrow"><span /> Something special</p>
        <h2>For moments worth keeping</h2>
        <a className="moly-primary-button" href="#collection">Find a gift</a>
      </section>

      <footer className="moly-footer">
        <button className="moly-brand moly-brand-button" type="button" onClick={() => navigate('/')} aria-label="Moly home"><span className="moly-brand-mark">M</span><span>MOLY</span></button>
        <p>Fine details for everyday stories.</p>
        <div><a href="#collection">Shop</a><a href="#story">About</a><a href="/settings">Studio</a></div>
      </footer>

      {dialog && (
        <div className="moly-dialog-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setDialog(null)
        }}>
          <section className="moly-dialog" role="dialog" aria-modal="true" aria-labelledby="moly-dialog-title">
            <button className="moly-dialog-close" type="button" aria-label="Close dialog" onClick={() => setDialog(null)}>×</button>
            {dialog === 'search' && (
              <>
                <p className="moly-eyebrow"><span /> Find a piece</p>
                <h2 id="moly-dialog-title">Search Moly</h2>
                <label htmlFor="moly-search">Search the collection</label>
                <input id="moly-search" type="search" placeholder="Necklaces, pearls, rings…" />
              </>
            )}
            {dialog === 'bag' && (
              <>
                <p className="moly-eyebrow"><span /> Your selection</p>
                <h2 id="moly-dialog-title">Shopping bag</h2>
                <p className="moly-dialog-empty">Your bag is currently empty.</p>
                {favorites.length > 0 && <p className="moly-dialog-empty">{favorites.length} favorite{favorites.length === 1 ? '' : 's'} saved.</p>}
              </>
            )}
            {dialog === 'collection' && (
              <>
                <p className="moly-eyebrow"><span /> All pieces</p>
                <h2 id="moly-dialog-title">The collection</h2>
                <div className="moly-dialog-products">
                  {products.map((product) => (
                    <button type="button" key={product.name} onClick={() => toggleFavorite(product.name)}>
                      <span>{product.name}</span>
                      <strong>{product.price}</strong>
                    </button>
                  ))}
                </div>
              </>
            )}
          </section>
        </div>
      )}
    </main>
  )
}

export default HomePage
