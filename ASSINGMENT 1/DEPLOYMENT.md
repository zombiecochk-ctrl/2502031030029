# Deployment Guide

This guide explains how to deploy TechShop to various platforms.

## Local Development

### Option 1: Direct File Opening
Simply open `index.html` in your web browser.

### Option 2: Live Server (Recommended)
```bash
# Install Live Server extension in VS Code
# Right-click on index.html → Open with Live Server
```

### Option 3: Python HTTP Server
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Then visit: `http://localhost:8000`

## GitHub Pages

1. Push your code to GitHub
2. Go to repository Settings → Pages
3. Select branch: `main` or `master`
4. Select folder: `/ (root)`
5. Click Save
6. Your site will be available at: `https://yourusername.github.io/techshop`

## Netlify

### Option 1: Git Integration
1. Sign up at [netlify.com](https://netlify.com)
2. Click "New site from Git"
3. Connect your GitHub account
4. Select repository
5. Leave build settings empty (no build command needed)
6. Click Deploy

### Option 2: Drag & Drop
1. Build a production version locally
2. Drag the project folder to Netlify dashboard
3. Your site will be deployed instantly

## Vercel

1. Sign up at [vercel.com](https://vercel.com)
2. Click "Import Project"
3. Import your GitHub repository
4. Click Deploy
5. Your site will be live at a Vercel URL

## Traditional Web Hosting

### Using FTP:
1. Connect to your hosting via FTP
2. Upload all files to the `public_html` directory
3. Ensure proper file permissions (644 for files, 755 for folders)
4. Access your site via your domain

### Using cPanel:
1. Upload files to File Manager
2. Extract if zipped
3. Update DNS if necessary
4. Access via domain

## Environment Setup

### Install Node.js (Optional, for future enhancement)
```bash
node --version
npm --version
```

### Create .env file (if needed)
```
API_KEY=your_key_here
API_URL=https://api.example.com
```

## Pre-Deployment Checklist

- [ ] All links are working
- [ ] Mobile responsive design tested
- [ ] All images load correctly
- [ ] No console errors or warnings
- [ ] Cart functionality working
- [ ] Search feature working
- [ ] Forms submit properly
- [ ] Performance optimized
- [ ] Security headers configured
- [ ] SEO meta tags added

## Optimization Tips

### Image Optimization
```bash
# Use modern formats
Convert PNG to WebP when possible
Compress images using:
- TinyPNG
- ImageOptim
- Squoosh
```

### CSS/JS Minification
```bash
# Use online tools or build tools
- CSSNano for CSS
- Terser for JavaScript
- HTML Minifier for HTML
```

### Performance Monitoring
- Use Google PageSpeed Insights
- Check Core Web Vitals
- Monitor with GTmetrix
- Test with WebPageTest

## SSL Certificate

For HTTPS (required for production):
- GitHub Pages: Automatic
- Netlify: Automatic
- Vercel: Automatic
- Traditional Hosting: Use Let's Encrypt (free)

## Maintenance

### Regular Updates
- Update dependencies
- Fix security vulnerabilities
- Monitor for broken links
- Update content regularly

### Backup Strategy
- Use Git for version control
- Regular backups of database (if applicable)
- Keep copy of configuration files

## Troubleshooting

### Pages Not Loading
- Check file paths
- Verify CORS settings
- Check browser console for errors
- Test on different browser

### Cart Not Working
- Check localStorage in browser DevTools
- Verify JavaScript is enabled
- Check for console errors
- Test on different device

### Performance Issues
- Check image file sizes
- Minimize CSS/JS
- Enable caching headers
- Use CDN for assets

## Support

For deployment issues, check:
1. Platform documentation
2. GitHub repository issues
3. Community forums
4. Stack Overflow

---

Happy deploying! 🚀
