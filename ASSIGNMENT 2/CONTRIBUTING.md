# Contributing to TechShop

Thank you for your interest in contributing to TechShop! This document provides guidelines and instructions for contributing.

## Code Standards

### HTML
- Use semantic HTML5 elements
- Include proper meta tags (charset, viewport)
- Add meaningful alt text to images
- Use proper heading hierarchy (h1, h2, h3, etc.)
- Indent with 4 spaces or 2 spaces (be consistent)

### CSS
- Use CSS custom properties for colors and sizing
- Follow BEM naming convention where appropriate
- Mobile-first approach
- Group related styles together
- Use shorthand properties when possible
- Comment complex selectors

### JavaScript
- Use vanilla JavaScript (no frameworks unless necessary)
- Use meaningful variable and function names
- Add comments for complex logic
- Use const and let instead of var
- Use arrow functions for consistency
- Handle errors gracefully

## Pull Request Process

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Test on multiple devices (mobile, tablet, desktop)
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to your branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request with a clear description of changes

## Testing Checklist

Before submitting a PR, ensure:
- [ ] Code has no console errors
- [ ] Responsive design works on 480px, 768px, 1200px viewports
- [ ] All links work correctly
- [ ] Cart functionality works properly
- [ ] Search feature works as expected
- [ ] Forms submit without errors
- [ ] Page load time is acceptable

## Reporting Issues

When reporting issues, include:
- Clear description of the problem
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots/videos if applicable
- Browser and device information

## Feature Requests

For feature requests, please:
- Explain the use case
- Describe the desired behavior
- Provide mockups or examples if helpful
- Consider impact on mobile devices

## Performance Guidelines

- Keep CSS file sizes under 50KB
- Minimize JavaScript bundle size
- Optimize images (use modern formats like WebP)
- Use CSS variables instead of hardcoded values
- Avoid inline styles when possible

## Questions?

Feel free to open an issue with the "question" label for any clarifications.

---

Happy contributing! 🎉
