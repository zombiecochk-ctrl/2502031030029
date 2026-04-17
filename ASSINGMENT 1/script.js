/* ===== SHOPPING CART FUNCTIONALITY ===== */

// Initialize cart from localStorage
let cart = JSON.parse(localStorage.getItem('techshop-cart')) || [];

const products = [
    { id: 1, name: 'Wireless Headphones', price: 159.99, url: 'products/wireless-headphones.html' },
    { id: 2, name: 'Smart Watch', price: 254.99, url: 'products/smart-watch.html' },
    { id: 3, name: 'Portable Speaker', price: 79.99, url: 'products/portable-speaker.html' },
    { id: 4, name: 'Webcam 4K', price: 112.49, url: 'products/webcam-4k.html' },
    { id: 5, name: 'USB Hub 7-Port', price: 29.99, url: 'products/usb-hub.html' },
    { id: 6, name: 'Phone Stand', price: 17.99, url: 'products/phone-stand.html' }
];

// Load cart on page load
document.addEventListener('DOMContentLoaded', function() {
    updateCartUI();
    
    // Close nav when clicking links
    const navLinks = document.querySelectorAll('.navbar a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            const navbar = document.getElementById('navbar');
            if (navbar) {
                navbar.classList.remove('active');
            }
        });
    });
    
    // Close modals when clicking outside
    document.addEventListener('click', function(event) {
        const cartModal = document.getElementById('cart-modal');
        const searchModal = document.getElementById('search-modal');
        
        if (cartModal && !cartModal.contains(event.target) && event.target.classList[0] !== 'cart-icon' && !event.target.closest('.cart-icon')) {
            cartModal.classList.remove('active');
        }
        
        if (searchModal && !searchModal.contains(event.target) && event.target.id !== 'search-input') {
            searchModal.remove();
        }
    });
    
    // Close on Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            const cartModal = document.getElementById('cart-modal');
            const searchModal = document.getElementById('search-modal');
            if (cartModal) cartModal.classList.remove('active');
            if (searchModal) searchModal.remove();
        }
    });
});

// Add product to cart
function addToCart(productName, price) {
    const cartItem = {
        id: Date.now(),
        name: productName,
        price: price,
        quantity: 1
    };
    
    // Check if product already exists
    const existingItem = cart.find(item => item.name === productName);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push(cartItem);
    }
    
    localStorage.setItem('techshop-cart', JSON.stringify(cart));
    updateCartUI();
    showNotification(`✅ ${productName} added to cart!`);
    
    // Auto-open cart after 500ms
    setTimeout(() => {
        toggleCart();
    }, 500);
}

// Remove item from cart
function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    localStorage.setItem('techshop-cart', JSON.stringify(cart));
    updateCartUI();
    showNotification('❌ Item removed from cart');
}

// Update item quantity
function updateQuantity(itemId, quantity) {
    const item = cart.find(item => item.id === itemId);
    if (item) {
        item.quantity = parseInt(quantity);
        if (item.quantity <= 0) {
            removeFromCart(itemId);
        } else {
            localStorage.setItem('techshop-cart', JSON.stringify(cart));
            updateCartUI();
        }
    }
}

// Update cart UI
function updateCartUI() {
    const cartCount = document.getElementById('cart-count');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    
    // Update cart count
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
    
    // Update cart items display
    if (cartItemsContainer) {
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p style="text-align: center; padding: 20px; color: #999;">Your cart is empty</p>';
        } else {
            cartItemsContainer.innerHTML = cart.map(item => `
                <div class="cart-item" style="display: flex; justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: 1px solid #e0e0e0;">
                    <div style="flex: 1;">
                        <p style="margin: 0 0 5px 0; font-weight: 600; font-size: 14px;">${item.name}</p>
                        <p style="margin: 0; color: #666; font-size: 12px;">$${item.price.toFixed(2)} × ${item.quantity}</p>
                    </div>
                    <div style="display: flex; align-items: center; gap: 8px;">
                        <input type="number" value="${item.quantity}" min="1" onchange="updateQuantity(${item.id}, this.value)" style="width: 50px; padding: 4px; border: 1px solid #ddd; border-radius: 4px; font-size: 12px;">
                        <button class="remove-btn" onclick="removeFromCart(${item.id})">✕</button>
                    </div>
                </div>
            `).join('');
        }
    }
    
    // Update total
    if (cartTotal) {
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = total.toFixed(2);
    }
}

// Toggle cart modal
function toggleCart() {
    const cartModal = document.getElementById('cart-modal');
    if (cartModal) {
        cartModal.classList.toggle('active');
    }
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    alert(`✅ Order Complete!\n\nItems: ${itemCount}\nTotal: $${total.toFixed(2)}\n\nThank you for your purchase!`);
    
    cart = [];
    localStorage.setItem('techshop-cart', JSON.stringify(cart));
    updateCartUI();
    toggleCart();
}

// Show notification toast
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #000000;
        color: #ffffff;
        padding: 15px 20px;
        border-radius: 6px;
        font-size: 14px;
        font-weight: 600;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        z-index: 1001;
        animation: slideIn 0.3s ease forwards;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    if (!document.querySelector('style[data-animation]')) {
        style.setAttribute('data-animation', 'true');
        document.head.appendChild(style);
    }
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease forwards';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

/* ===== MOBILE MENU TOGGLE ===== */
function toggleMenu() {
    const navbar = document.getElementById('navbar');
    if (navbar) {
        navbar.classList.toggle('active');
    }
}

/* ===== SEARCH FUNCTIONALITY ===== */
function searchProducts(query) {
    if (!query.trim()) {
        const existingModal = document.getElementById('search-modal');
        if (existingModal) {
            existingModal.remove();
        }
        return;
    }
    
    const results = products.filter(product => 
        product.name.toLowerCase().includes(query.toLowerCase())
    );
    
    displaySearchResults(results, query);
}

function displaySearchResults(results, query) {
    let modal = document.getElementById('search-modal');
    
    if (!modal) {
        modal = createSearchModal();
    }
    
    const searchContent = modal.querySelector('.search-results-content');
    
    if (results.length === 0) {
        searchContent.innerHTML = `<p style="text-align: center; padding: 20px; color: #999;">No products found for "${query}"</p>`;
    } else {
        searchContent.innerHTML = `
            <div style="padding: 20px;">
                <h3 style="margin-top: 0; color: #000; font-size: 18px;">Search Results</h3>
                <div style="display: grid; gap: 15px;">
                    ${results.map(product => `
                        <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px; background: #f5f5f5; border-radius: 6px;">
                            <div>
                                <p style="margin: 0 0 5px 0; font-weight: 600; color: #000;">${product.name}</p>
                                <p style="margin: 0; color: #666; font-size: 13px;">$${product.price.toFixed(2)}</p>
                            </div>
                            <a href="${product.url}" style="background: #000; color: #fff; padding: 8px 15px; border-radius: 4px; text-decoration: none; font-size: 12px; font-weight: 600;">View</a>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }
}

function createSearchModal() {
    const modal = document.createElement('div');
    modal.id = 'search-modal';
    modal.style.cssText = `
        position: fixed;
        top: 80px;
        left: 50%;
        transform: translateX(-50%);
        background: #ffffff;
        border: 2px solid #e0e0e0;
        border-radius: 8px;
        max-width: 500px;
        width: 90%;
        max-height: 400px;
        overflow-y: auto;
        z-index: 200;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
    `;
    modal.innerHTML = '<div class="search-results-content"></div>';
    document.body.appendChild(modal);
    return modal;
}

function closeSearchResults() {
    const modal = document.getElementById('search-modal');
    if (modal) {
        modal.remove();
    }
}
