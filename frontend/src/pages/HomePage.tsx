import React, { useState } from 'react'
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

const HomePage: React.FC = () => {
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <main className="moly-page">
      <nav className="moly-nav" aria-label="Main navigation">
        <a className="moly-brand" href="#" aria-label="Moly home">
          <span className="moly-brand-mark">M</span>
          <span>MOLY</span>
        </a>

        <button
          className="moly-menu-button"
          type="button"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span />
        </button>

        <div className={`moly-nav-links ${menuOpen ? 'is-open' : ''}`}>
          <a href="#collection" onClick={() => setMenuOpen(false)}>Collection</a>
          <a href="#story" onClick={() => setMenuOpen(false)}>Our story</a>
          <a href="#gifts" onClick={() => setMenuOpen(false)}>Gifts</a>
        </div>

        <div className="moly-nav-actions">
          <button type="button" aria-label="Search"><SearchIcon /></button>
          <button type="button" aria-label="Shopping bag"><BagIcon /><span>0</span></button>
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
          <a className="moly-text-button" href="#collection">View all pieces <span>→</span></a>
        </div>

        <div className="moly-product-grid">
          {products.map((product, index) => (
            <article className="moly-product-card" key={product.name}>
              <div className="moly-product-image">
                <img src={product.image} alt={product.name} />
                {index === 0 && <span className="moly-badge">Best seller</span>}
                <button type="button" aria-label={`Add ${product.name} to bag`}>♡</button>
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
        <a className="moly-brand" href="#"><span className="moly-brand-mark">M</span><span>MOLY</span></a>
        <p>Fine details for everyday stories.</p>
        <div><a href="#collection">Shop</a><a href="#story">About</a><a href="/settings">Studio</a></div>
      </footer>
    </main>
  )
}

export default HomePage
