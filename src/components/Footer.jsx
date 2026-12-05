import React from 'react'
import { GitBranch, Mail, Zap } from 'lucide-react'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h4>LiaMoto Graphics</h4>
            <p>Celebrating motorcycle culture with legendary reviews and exclusive merchandise.</p>
            <div className="social-links">
              <a href="#" className="social-link" aria-label="GitHub">
                <GitBranch size={24} />
              </a>
              <a href="#" className="social-link" aria-label="Email">
                <Mail size={24} />
              </a>
              <a href="#" className="social-link" aria-label="Twitter">
                <Zap size={24} />
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#reviews">Reviews</a></li>
              <li><a href="#merch">Merchandise</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Info</h4>
            <ul>
              <li>Email: hello@liammoto.com</li>
              <li>Phone: (555) 123-4567</li>
              <li>Location: Rev City, USA</li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Newsletter</h4>
            <p className="footer-text">Get the latest reviews and exclusive offers.</p>
            <div className="newsletter">
              <input type="email" placeholder="Your email" />
              <button>Subscribe</button>
            </div>
          </div>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-bottom">
          <p>&copy; 2024 LiaMoto Graphics. All rights reserved. <span className="flame">🔥</span></p>
          <p>Built with passion for motorcycle enthusiasts.</p>
        </div>
      </div>
    </footer>
  )
}
