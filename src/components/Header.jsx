import React, { useState } from 'react'
import { Menu, X, Flame } from 'lucide-react'
import './Header.css'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <Flame className="flame-icon" size={32} />
          <span className="logo-text">LiaMoto</span>
          <span className="logo-subtext">Graphics</span>
        </div>

        <button className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <nav className={`nav ${isOpen ? 'active' : ''}`}>
          <a href="#reviews">Reviews</a>
          <a href="#merch">Merchandise</a>
          <a href="#about">About</a>
          <a href="#contact" className="cta-btn">Contact</a>
        </nav>
      </div>
    </header>
  )
}
