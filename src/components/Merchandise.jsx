import React, { useState } from 'react'
import { ShoppingCart, Flame } from 'lucide-react'
import './Merchandise.css'

const merchData = [
  {
    id: 1,
    name: 'Flame Jersey',
    price: 49.99,
    image: '👕',
    color: 'Red/Yellow',
    description: 'High-performance riding jersey with flame graphics'
  },
  {
    id: 2,
    name: 'Leather Jacket',
    price: 199.99,
    image: '🧥',
    color: 'Black/Orange',
    description: 'Premium leather jacket with custom branding'
  },
  {
    id: 3,
    name: 'Helmet Stickers Pack',
    price: 12.99,
    image: '🚲',
    color: 'Multi',
    description: 'High-quality vinyl stickers featuring flames and logos'
  },
  {
    id: 4,
    name: 'Riding Gloves',
    price: 79.99,
    image: '🧤',
    color: 'Black/Red',
    description: 'Protective gloves with premium grip and durability'
  },
  {
    id: 5,
    name: 'Trucker Cap',
    price: 34.99,
    image: '🧢',
    color: 'Black',
    description: 'Classic trucker cap with embroidered flame logo'
  },
  {
    id: 6,
    name: 'Technical Hoodie',
    price: 89.99,
    image: '🏷️',
    color: 'Charcoal',
    description: 'Performance hoodie for the modern rider'
  },
]

export default function Merchandise() {
  const [cart, setCart] = useState([])
  const [hoveredItem, setHoveredItem] = useState(null)

  const addToCart = (item) => {
    setCart([...cart, item])
    // Visual feedback
    setTimeout(() => setCart(cart.slice(1)), 2000)
  }

  return (
    <section className="merchandise" id="merch">
      <div className="merch-container">
        <div className="section-header">
          <h2 className="section-title">
            <Flame className="title-icon" size={40} />
            Legendary Merch
          </h2>
          <p className="section-subtitle">Wear your passion. Ride with pride.</p>
        </div>

        <div className="merch-grid">
          {merchData.map((item, index) => (
            <div
              key={item.id}
              className="merch-card"
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <div className="merch-image-container">
                <div className="merch-image">
                  <span className="merch-emoji">{item.image}</span>
                </div>
                <div className="flame-badge">
                  <Flame size={16} />
                </div>
              </div>

              <div className="merch-details">
                <h3 className="merch-name">{item.name}</h3>
                <p className="merch-color">{item.color}</p>
                <p className="merch-desc">{item.description}</p>

                <div className="merch-footer">
                  <div className="price-tag">
                    <span className="currency">$</span>
                    <span className="amount">{item.price}</span>
                  </div>
                  <button
                    className="add-to-cart-btn"
                    onClick={() => addToCart(item)}
                  >
                    <ShoppingCart size={18} />
                  </button>
                </div>
              </div>

              {hoveredItem === item.id && (
                <div className="card-overlay">
                  <button className="view-btn">View Details</button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {cart.length > 0 && (
        <div className="cart-notification">
          <div className="cart-popup">
            <ShoppingCart size={20} />
            <span>Added to cart!</span>
            <span className="cart-count">{cart.length}</span>
          </div>
        </div>
      )}
    </section>
  )
}
