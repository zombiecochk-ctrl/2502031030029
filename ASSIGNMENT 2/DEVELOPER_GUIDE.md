# TechShop Development Guide

Quick reference for developers working on TechShop.

## Quick Start

1. Clone the repo: `git clone https://github.com/yourusername/techshop.git`
2. Open `index.html` in your browser
3. Start developing!

## File Structure Overview

```
techshop/
├── README.md               # Project overview
├── CONTRIBUTING.md         # Contribution guidelines
├── DEPLOYMENT.md           # Deployment instructions
├── package.json            # Project metadata
├── .gitignore             # Git ignore rules
│
├── index.html             # Homepage
├── products.html          # Products listing
├── about.html             # About page
├── contact.html           # Contact page
├── script.js              # Main JavaScript
│
├── css/                   # Stylesheets
│   ├── variables.css
│   ├── header.css
│   ├── hero.css
│   ├── products.css
│   ├── buttons.css
│   ├── cart.css
│   ├── forms.css
│   ├── pages.css
│   ├── footer.css
│   ├── responsive.css
│   ├── main.css
│   └── README.md
│
└── products/              # Product detail pages
    ├── wireless-headphones.html
    ├── smart-watch.html
    ├── portable-speaker.html
    ├── webcam-4k.html
    ├── usb-hub.html
    └── phone-stand.html
```

## Development Workflow

### Adding a New Product

1. Create `products/new-product.html` based on existing template
2. Add product to array in `script.js`:
   ```javascript
   { id: 7, name: 'New Product', price: 99.99, url: 'products/new-product.html' }
   ```
3. Add product card to `products.html` or homepage
4. Test cart and search functionality

### Modifying Styles

1. Edit relevant CSS file in `css/` directory
2. Test on mobile (480px), tablet (768px), and desktop (1200px)
3. Check `responsive.css` for media query updates
4. Test in multiple browsers

### Fixing Bugs

1. Check browser console for errors
2. Test on different devices/browsers
3. Review recent changes
4. Create fix with clear commit message
5. Test thoroughly before committing

## Key Functions in script.js

| Function | Purpose |
|----------|---------|
| `addToCart()` | Add product to shopping cart |
| `removeFromCart()` | Remove item from cart |
| `updateCartUI()` | Update cart display |
| `toggleCart()` | Show/hide cart modal |
| `toggleMenu()` | Show/hide mobile menu |
| `searchProducts()` | Search products in real-time |
| `checkout()` | Process checkout |

## CSS Variable Reference

```css
/* Colors */
--primary-black: #000000;
--text-dark: #333333;
--text-gray: #666666;
--bg-light: #f5f5f5;
--accent-red: #cc0000;
--white: #ffffff;
```

## Testing Checklist

- [ ] Responsive on 480px, 768px, 1200px
- [ ] All pages load without errors
- [ ] Cart add/remove works
- [ ] Search functionality works
- [ ] All links navigate correctly
- [ ] Forms submit properly
- [ ] No console errors
- [ ] Images load correctly
- [ ] Animations smooth
- [ ] Touch targets large enough on mobile

## Common Issues & Solutions

### Cart not persisting?
- Check if localStorage is enabled
- Verify `techshop-cart` key in browser DevTools
- Check for errors in console

### Images not showing?
- Verify image URLs are correct
- Check if URLs are accessible
- Use browser DevTools Network tab to debug

### Responsive layout broken?
- Check media queries in `responsive.css`
- Test with actual device or browser DevTools
- Verify viewport meta tag in HTML

### Performance slow?
- Check for large unoptimized images
- Minimize CSS/JS files
- Reduce animation complexity
- Check browser DevTools Performance tab

## Performance Guidelines

- Keep CSS under 50KB
- Minimize JavaScript usage
- Optimize images to <100KB each
- Use CSS Grid/Flexbox instead of floats
- Lazy load images when possible
- Minimize reflows/repaints

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS 13+, Android 9+)

## Getting Help

1. Check existing GitHub issues
2. Review CONTRIBUTING.md
3. Check DEPLOYMENT.md for setup issues
4. Search Stack Overflow
5. Create new issue with detailed information

## Version History

- **v1.0.0** (April 2026) - Initial release
  - 6 featured products
  - Shopping cart with localStorage
  - Responsive design
  - Product search
  - Mobile navigation

---

**Last Updated**: April 17, 2026

For more details, see individual README files in each directory.
