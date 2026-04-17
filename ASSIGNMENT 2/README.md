# 🛍️ TechShop - E-Commerce Website

A modern, responsive e-commerce website built with HTML, CSS, and JavaScript. Perfect for selling tech products with an elegant user interface.

## ✨ Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Product Catalog**: Browse and search through multiple tech products
- **Shopping Cart**: Add products to cart with persistent storage using localStorage
- **Product Details**: Detailed product pages with specifications and customer reviews
- **Search Functionality**: Real-time product search
- **Mobile Menu**: Hamburger menu for mobile navigation
- **Modern UI**: Clean, modern design with smooth animations

## 📁 Project Structure

```
WEBSITE/
├── index.html              # Home page
├── products.html           # Products listing page
├── about.html              # About page
├── contact.html            # Contact page
├── cart.html               # Shopping cart page
├── script.js               # Main JavaScript file
├── styles.css              # Main styles (optional)
│
├── css/                    # CSS stylesheets
│   ├── variables.css       # CSS custom properties
│   ├── header.css          # Header styling
│   ├── hero.css            # Hero section styling
│   ├── products.css        # Products grid styling
│   ├── buttons.css         # Button styles
│   ├── cart.css            # Cart styling
│   ├── forms.css           # Form styling
│   ├── pages.css           # Page-specific styles
│   ├── footer.css          # Footer styling
│   ├── responsive.css      # Mobile/tablet responsive styles
│   ├── main.css            # Global styles
│   └── README.md           # CSS documentation
│
└── products/               # Individual product pages
    ├── wireless-headphones.html
    ├── smart-watch.html
    ├── portable-speaker.html
    ├── webcam-4k.html
    ├── usb-hub.html
    └── phone-stand.html
```

## 🚀 Getting Started

1. **Clone the repository:**
```bash
git clone https://github.com/yourusername/techshop.git
cd techshop
```

2. **Open in browser:**
```bash
# Simply open index.html in your web browser
# Or use a local server like Live Server in VS Code
```

## 💻 Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with Flexbox and Grid
- **JavaScript (Vanilla)**: No frameworks, pure JavaScript
- **localStorage**: For persistent cart data

## 🛒 Features Details

### Shopping Cart
- Add/remove products from cart
- Adjust quantities
- Persistent storage using localStorage
- Automatic total calculation
- Toast notifications for user feedback

### Search
- Real-time product search
- Filters products by name and price
- Drop-down results modal

### Responsive Design
- Mobile-first approach
- Breakpoints at 768px and 480px
- Touch-friendly buttons
- Optimized images

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎨 Color Scheme

- **Primary**: Black (#000000)
- **Secondary**: Light Gray (#f5f5f5)
- **Accent**: Red (#cc0000) for sale badges
- **Text**: Dark Gray (#666666)

## 📝 Product Data

Products are currently hardcoded in the JavaScript file. You can modify the `products` array in `script.js` to:
- Add new products
- Change prices
- Update product URLs
- Modify product details

## 🔧 Customization

### Adding New Products

Edit the `products` array in `script.js`:
```javascript
const products = [
    { id: 1, name: 'Product Name', price: 99.99, url: 'products/product-slug.html' },
    // Add more products...
];
```

### Changing Colors

Edit `css/variables.css` to customize the color scheme:
```css
:root {
    --primary-color: #000000;
    --secondary-color: #f5f5f5;
    --accent-color: #cc0000;
}
```

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

TechShop Development Team

## 🙋 Support

For support, open an issue on GitHub or contact us through the website contact page.

---

**Made with ❤️ by the TechShop Team**
