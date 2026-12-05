import React from 'react'
import { Zap, ChevronRight } from 'lucide-react'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-background">
        <div className="flame-left"></div>
        <div className="flame-right"></div>
      </div>

      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            <span className="spark">⚡</span> IGNITE YOUR RIDE <span className="spark">⚡</span>
          </h1>
          <p className="hero-subtitle">
            Expert motorcycle reviews, legendary stories, and exclusive merch for riders who demand more
          </p>
          <div className="hero-cta">
            <button className="btn btn-primary">
              <Zap size={20} /> Explore Reviews
            </button>
            <button className="btn btn-secondary">
              Shop Merch <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="hero-graphic">
          <div className="motorcycle-silhouette">
            <svg viewBox="0 0 400 300" className="moto-svg">
              <defs>
                <linearGradient id="flameGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{ stopColor: '#ff6b1a', stopOpacity: 1 }} />
                  <stop offset="100%" style={{ stopColor: '#ffd700', stopOpacity: 1 }} />
                </linearGradient>
              </defs>
              {/* Wheels */}
              <circle cx="80" cy="200" r="40" fill="none" stroke="url(#flameGrad)" strokeWidth="3" />
              <circle cx="320" cy="200" r="40" fill="none" stroke="url(#flameGrad)" strokeWidth="3" />
              {/* Wheel spokes */}
              <line x1="80" y1="160" x2="80" y2="240" stroke="url(#flameGrad)" strokeWidth="2" />
              <line x1="40" y1="200" x2="120" y2="200" stroke="url(#flameGrad)" strokeWidth="2" />
              <line x1="320" y1="160" x2="320" y2="240" stroke="url(#flameGrad)" strokeWidth="2" />
              <line x1="280" y1="200" x2="360" y2="200" stroke="url(#flameGrad)" strokeWidth="2" />
              {/* Frame */}
              <path d="M 120 180 L 280 180 L 260 100 L 140 120 Z" fill="none" stroke="url(#flameGrad)" strokeWidth="3" />
              {/* Handlebars */}
              <line x1="140" y1="120" x2="130" y2="80" stroke="url(#flameGrad)" strokeWidth="3" />
              <line x1="140" y1="120" x2="150" y2="80" stroke="url(#flameGrad)" strokeWidth="3" />
              {/* Exhaust pipes with flames */}
              <path d="M 240 180 Q 250 150 245 120" fill="none" stroke="url(#flameGrad)" strokeWidth="2" />
            </svg>
          </div>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="scroll-dot"></div>
        <span>Scroll to explore</span>
      </div>
    </section>
  )
}
