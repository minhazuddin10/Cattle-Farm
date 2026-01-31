import { useState } from 'react'
import './Header.css'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <header className="header">
      <div className="header-inner">
        <a href="#" className="logo" onClick={(e) => { e.preventDefault(); scrollTo('hero') }}>
          🐄 গরুর ফার্ম
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="মেনু">
          <span></span>
          <span></span>
          <span></span>
        </button>
        <nav className={`nav ${menuOpen ? 'open' : ''}`}>
          <a href="#home" onClick={(e) => { e.preventDefault(); scrollTo('hero') }}>হোম</a>
          <a href="#about" onClick={(e) => { e.preventDefault(); scrollTo('about') }}>আমাদের সম্পর্কে</a>
          <a href="#cattle" onClick={(e) => { e.preventDefault(); scrollTo('cattle') }}>গরু</a>
          <a href="#products" onClick={(e) => { e.preventDefault(); scrollTo('products') }}>পণ্য</a>
          <a href="#contact" onClick={(e) => { e.preventDefault(); scrollTo('contact') }}>যোগাযোগ</a>
        </nav>
      </div>
    </header>
  )
}
