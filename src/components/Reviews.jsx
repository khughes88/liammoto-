import React, { useState } from 'react'
import { Star, Zap } from 'lucide-react'
import './Reviews.css'

const reviewsData = [
  {
    id: 1,
    name: 'Harley-Davidson Street 750',
    year: 2024,
    rating: 4.8,
    image: '🏍️',
    description: 'Raw power meets urban agility. This beast delivers legendary performance.',
    highlight: 'Pure American Thunder'
  },
  {
    id: 2,
    name: 'Kawasaki Ninja H2 SX SE',
    year: 2024,
    rating: 4.9,
    image: '⚡',
    description: 'Supercharged performance for those who crave extreme speed and control.',
    highlight: 'Hyperbike Excellence'
  },
  {
    id: 3,
    name: 'Ducati Panigale V4',
    year: 2024,
    rating: 4.7,
    image: '🔥',
    description: 'Italian engineering meets cutting-edge technology. Designed for speed demons.',
    highlight: 'Racing DNA'
  },
  {
    id: 4,
    name: 'BMW S1000RR',
    year: 2024,
    rating: 4.9,
    image: '🌪️',
    description: 'German precision and performance. Built for the track and the street.',
    highlight: 'Precision Engineering'
  },
]

export default function Reviews() {
  const [activeReview, setActiveReview] = useState(null)

  return (
    <section className="reviews" id="reviews">
      <div className="reviews-container">
        <div className="section-header">
          <h2 className="section-title">
            <Zap className="title-icon" size={40} />
            Legendary Rides Reviewed
          </h2>
          <p className="section-subtitle">Expert analysis of motorcycles that define the legend</p>
        </div>

        <div className="reviews-grid">
          {reviewsData.map((review, index) => (
            <div
              key={review.id}
              className={`review-card ${activeReview === review.id ? 'active' : ''}`}
              onMouseEnter={() => setActiveReview(review.id)}
              onMouseLeave={() => setActiveReview(null)}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="review-image">
                <span className="emoji">{review.image}</span>
                <div className="glow-effect"></div>
              </div>

              <div className="review-info">
                <h3 className="review-name">{review.name}</h3>
                <p className="review-year">{review.year}</p>

                <div className="review-rating">
                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={i < Math.floor(review.rating) ? 'filled' : 'empty'}
                      />
                    ))}
                  </div>
                  <span className="rating-value">{review.rating}</span>
                </div>

                <p className="review-highlight">{review.highlight}</p>
                <p className="review-description">{review.description}</p>

                <button className="read-btn">Read Full Review →</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
