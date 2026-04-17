# ShopHub Product Images Reference

This document lists all product images used in the e-commerce website.

## Product Images

### 1. Wireless Headphones
- **Current URL:** `https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop`
- **Source:** Unsplash
- **Photographer:** Omnivoracious
- **License:** Unsplash License (Free for commercial use)
- **Used on:** index.html (Featured), products.html

### 2. Smart Watch
- **Current URL:** `https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop`
- **Source:** Unsplash
- **Photographer:** Onur Binay
- **License:** Unsplash License (Free for commercial use)
- **Used on:** index.html (Featured), products.html

### 3. Portable Speaker
- **Current URL:** `https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=300&fit=crop`
- **Source:** Unsplash
- **Photographer:** Lourens Postma
- **License:** Unsplash License (Free for commercial use)
- **Used on:** index.html (Featured), products.html

### 4. Webcam 4K
- **Current URL:** `https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&h=300&fit=crop`
- **Source:** Unsplash
- **Photographer:** Dominik Scythe
- **License:** Unsplash License (Free for commercial use)
- **Used on:** products.html

### 5. USB Hub 7-Port
- **Current URL:** `https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400&h=300&fit=crop`
- **Source:** Unsplash
- **Photographer:** Franck
- **License:** Unsplash License (Free for commercial use)
- **Used on:** products.html

### 6. Adjustable Phone Stand
- **Current URL:** `https://images.unsplash.com/photo-1559056199-641a0ac8b3f4?w=400&h=300&fit=crop`
- **Source:** Unsplash
- **Photographer:** Carlos Muza
- **License:** Unsplash License (Free for commercial use)
- **Used on:** products.html

## How to Replace Product Images

### Option 1: Use Different Unsplash Images
1. Go to https://unsplash.com/
2. Search for the product type (e.g., "headphones", "smartwatch")
3. Copy the photo ID from the URL (e.g., `505740420928-5e560c06d30e`)
4. Replace in HTML files: `https://images.unsplash.com/photo-[PHOTO-ID]?w=400&h=300&fit=crop`

### Option 2: Use Local Images
1. Save images locally to `e:\WEBSITE\images\` folder
2. Update HTML img src to: `<img src="images/product-name.jpg" alt="Product Name">`
3. Benefits: Faster loading, no external dependencies

### Option 3: Use Different Image Service
- Pexels: https://www.pexels.com/
- Pixabay: https://pixabay.com/
- Custom photography

## Image Specifications

- **Recommended Size:** 400x300px (4:3 aspect ratio)
- **Format:** JPG or WebP
- **File Size:** Keep under 100KB per image for optimal performance
- **Alt Text:** Always include descriptive alt text for accessibility

## Files That Reference Product Images

- `index.html` - Featured products section (3 products)
- `products.html` - Full product catalog (6 products)

To update all product images, modify the `<img src="...">` tags in these files.
