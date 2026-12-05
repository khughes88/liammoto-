# 🏍️ Liammoto - Motorcycle Reviews & Merchandise

A modern, responsive static website celebrating motorcycle culture with legendary reviews and exclusive merchandise. Built with vanilla HTML, CSS, and JavaScript — zero dependencies, lightning-fast performance!

## ✨ Features

- **100% Static**: Pure HTML, CSS, and JavaScript — no frameworks or build tools needed
- **Completely Responsive**: Mobile-first design that works on all devices
- **Fast & Lightweight**: Single HTML file (38KB) with no external dependencies
- **Beautiful Animations**:
  - Smooth fade-in and glow effects
  - Flame flicker animations
  - Interactive hover states
  - Scroll-based reveals
- **Dark Theme**: Dark gradient background with flame-inspired orange/gold colors
- **Interactive Elements**:
  - Responsive navigation with mobile menu toggle
  - Dynamic reviews section with star ratings
  - Merchandise gallery with "add to cart" notifications
  - Newsletter signup
  - Social links

## 🚀 Quick Start

Just open `index.html` in any modern web browser. No installation, no build process required!

For local development with a simple server:
```bash
# Using Python 3
python -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (if installed)
npx http-server
```

Then visit `http://localhost:8000`

## 🎨 Color Scheme

- **Primary**: `#ff6b1a` (Orange/Flame Red)
- **Secondary**: `#ffd700` (Gold/Yellow)
- **Background**: `#0a0a0a` - `#1a1a1a` (Dark)
- **Text**: `#e0e0e0` (Light Gray)

## 📋 Sections

### Header
Sticky navigation with responsive hamburger menu and flaming logo

### Hero
Eye-catching landing section featuring:
- Animated title with glow effects
- Call-to-action buttons
- Motorcycle SVG graphic
- Smooth scroll indicator

### Reviews
Motorcycle showcase with:
- 4 legendary motorcycles
- Interactive hover effects
- Star ratings (out of 5)
- Descriptive highlights

### Merchandise
Product gallery with:
- 6 merchandise items
- Prices and color options
- "Add to cart" functionality
- Flame badges

### Footer
Comprehensive footer with:
- Social media links
- Quick navigation
- Contact information
- Newsletter signup

## 🔧 Customization

All data is stored in the JavaScript section at the bottom of `index.html`. Easy customization:

### Add New Reviews
Find the `reviewsData` array in the script and add new objects:
```javascript
{
  id: 5,
  name: 'Your Bike Name',
  year: 2024,
  rating: 4.8,
  image: '🏍️',
  description: 'Your description here',
  highlight: 'Your highlight'
}
```

### Add Products
Find the `merchData` array and add items:
```javascript
{
  id: 7,
  name: 'Your Product',
  price: 99.99,
  image: '👕',
  color: 'Color',
  description: 'Product description'
}
```

### Change Colors
Edit the CSS variables in the `<style>` section:
- Primary color: `#ff6b1a`
- Secondary color: `#ffd700`
- Background: `#0a0a0a` or `#1a1a1a`

## 📱 Browser Support

Works on all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎥 Animations

Smooth animations included:
- `fadeInUp` - Elements sliding up into view
- `glow` - Text glowing effects
- `flameFlicker` - Flame animation
- `pulse` - Pulsing opacity
- `slideInRight` - Sliding animations

## 🚀 Deployment

Deploy instantly to any static hosting:
- **GitHub Pages**: Just push to your repo
- **Netlify**: Drag and drop the index.html
- **Vercel**: Connect your repository
- **Any web server**: Upload index.html

## 📄 License

ISC

---

**Built with 🔥 for motorcycle enthusiasts — no bloat, all speed!**