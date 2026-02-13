// Products Data
const products = [
    { id: 1, name: 'Red Roses Bouquet', price: 49.99, category: 'romantic', description: 'Beautiful red roses perfect for expressing love', icon: '🌹' },
    { id: 2, name: 'Sunflower Delight', price: 39.99, category: 'birthday', description: 'Bright sunflowers to brighten any day', icon: '🌻' },
    { id: 3, name: 'Tulip Garden', price: 44.99, category: 'anniversary', description: 'Elegant tulips for special occasions', icon: '🌷' },
    { id: 4, name: 'Lavender Dreams', price: 34.99, category: 'getwell', description: 'Calming lavender bouquet', icon: '💜' },
    { id: 5, name: 'Pink Carnations', price: 29.99, category: 'romantic', description: 'Sweet pink carnations for your loved ones', icon: '🌸' },
    { id: 6, name: 'Daisy Bunch', price: 24.99, category: 'birthday', description: 'Fresh daisies to celebrate life', icon: '🌼' },
    { id: 7, name: 'Orchid Elegance', price: 59.99, category: 'anniversary', description: 'Exotic orchids for sophisticated taste', icon: '🌺' },
    { id: 8, name: 'Lily Paradise', price: 54.99, category: 'getwell', description: 'Pure white lilies for peace and comfort', icon: '🌺' },
    { id: 9, name: 'Mixed Bouquet', price: 64.99, category: 'romantic', description: 'Colorful mix of seasonal flowers', icon: '💐' },
    { id: 10, name: 'Cherry Blossoms', price: 69.99, category: 'birthday', description: 'Delicate cherry blossoms', icon: '🌸' },
    { id: 11, name: 'Peony Perfection', price: 74.99, category: 'anniversary', description: 'Luxurious peonies for special moments', icon: '🌹' },
    { id: 12, name: 'Hydrangea Heaven', price: 52.99, category: 'getwell', description: 'Beautiful hydrangeas in soft colors', icon: '💐' }
];

// Global Variables
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Hide loader
    setTimeout(() => {
        const loader = document.getElementById('loader');
        if (loader) loader.classList.add('hidden');
    }, 500);

    // Update cart count and wishlist count
    updateCartCount();
    updateWishlistCount();

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.style.boxShadow = '0 5px 20px rgba(255, 79, 129, 0.15)';
            } else {
                navbar.style.boxShadow = '0 5px 15px rgba(255, 79, 129, 0.1)';
            }
        }
    });

    // Hamburger menu
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.querySelector('.nav-links');
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            if (window.location.pathname.includes('shop.html')) {
                filterProducts(searchTerm);
            } else if (searchTerm.length > 2) {
                window.location.href = `shop.html?search=${searchTerm}`;
            }
        });
    }

    // Page-specific initialization
    const path = window.location.pathname;
    if (path.includes('index.html') || path.endsWith('/')) {
        loadFeaturedProducts();
    } else if (path.includes('shop.html')) {
        loadShopProducts();
        setupFilters();
    } else if (path.includes('product.html')) {
        loadProductDetails();
    } else if (path.includes('cart.html')) {
        loadCart();
    } else if (path.includes('checkout.html')) {
        loadCheckout();
        setupCheckoutForm();
    } else if (path.includes('wishlist.html')) {
        loadWishlist();
    }
});

// Toast Notification
function showToast(message) {
    const toast = document.getElementById('toast');
    if (toast) {
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
}

// Update Cart Count
function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

// Update Wishlist Count
function updateWishlistCount() {
    const wishlistCount = document.getElementById('wishlistCount');
    if (wishlistCount) {
        wishlistCount.textContent = wishlist.length;
    }
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showToast(`${product.name} added to cart!`);
}

// Toggle Wishlist
function toggleWishlist(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const index = wishlist.findIndex(item => item.id === productId);
    if (index > -1) {
        wishlist.splice(index, 1);
        showToast(`${product.name} removed from wishlist`);
    } else {
        // Store complete product info in wishlist
        wishlist.push({
            id: product.id,
            name: product.name,
            price: product.price,
            category: product.category,
            description: product.description,
            icon: product.icon
        });
        showToast(`${product.name} added to wishlist!`);
    }

    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistCount();
    
    // Update button state
    const btn = document.querySelector(`[data-wishlist-id="${productId}"]`);
    if (btn) {
        btn.classList.toggle('active');
    }
    
    // Reload wishlist page if on it
    if (window.location.pathname.includes('wishlist.html')) {
        loadWishlist();
    }
}

// Create Product Card
function createProductCard(product) {
    const isInWishlist = wishlist.some(item => item.id === product.id);
    
    return `
        <div class="product-card" data-category="${product.category}">
            <div class="product-image">
                <span>${product.icon}</span>
                <button class="wishlist-btn ${isInWishlist ? 'active' : ''}" 
                        data-wishlist-id="${product.id}" 
                        onclick="toggleWishlist(${product.id})">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <div class="product-actions">
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                    <a href="product.html?id=${product.id}" class="view-details-btn">View</a>
                </div>
            </div>
        </div>
    `;
}

// Load Featured Products (Home Page)
function loadFeaturedProducts() {
    const container = document.getElementById('featuredProducts');
    if (!container) return;

    const featured = products.slice(0, 6);
    container.innerHTML = featured.map(product => createProductCard(product)).join('');
}

// Load Shop Products
function loadShopProducts() {
    const container = document.getElementById('productsGrid');
    if (!container) return;

    // Check for search or category filter
    const urlParams = new URLSearchParams(window.location.search);
    const searchTerm = urlParams.get('search');
    const category = urlParams.get('category');

    let filteredProducts = products;

    if (searchTerm) {
        filteredProducts = products.filter(p => 
            p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.description.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }

    if (category && category !== 'all') {
        filteredProducts = filteredProducts.filter(p => p.category === category);
    }

    container.innerHTML = filteredProducts.map(product => createProductCard(product)).join('');
}

// Setup Filters
function setupFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const sortSelect = document.getElementById('sortSelect');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const category = btn.dataset.category;
            filterByCategory(category);
        });
    });

    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            sortProducts(e.target.value);
        });
    }
}

// Filter by Category
function filterByCategory(category) {
    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Filter Products (Search)
function filterProducts(searchTerm) {
    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
        const name = card.querySelector('h3').textContent.toLowerCase();
        const desc = card.querySelector('p').textContent.toLowerCase();
        
        if (name.includes(searchTerm) || desc.includes(searchTerm)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Sort Products
function sortProducts(sortType) {
    const container = document.getElementById('productsGrid');
    if (!container) return;

    const cards = Array.from(container.querySelectorAll('.product-card'));
    
    cards.sort((a, b) => {
        const priceA = parseFloat(a.querySelector('.product-price').textContent.replace('$', ''));
        const priceB = parseFloat(b.querySelector('.product-price').textContent.replace('$', ''));
        const nameA = a.querySelector('h3').textContent;
        const nameB = b.querySelector('h3').textContent;

        switch(sortType) {
            case 'price-low':
                return priceA - priceB;
            case 'price-high':
                return priceB - priceA;
            case 'name':
                return nameA.localeCompare(nameB);
            default:
                return 0;
        }
    });

    cards.forEach(card => container.appendChild(card));
}

// Load Product Details
function loadProductDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    const product = products.find(p => p.id === productId);

    if (!product) {
        window.location.href = 'shop.html';
        return;
    }

    const container = document.getElementById('productDetails');
    if (!container) return;

    const isInWishlist = wishlist.some(item => item.id === product.id);

    container.innerHTML = `
        <div class="product-details-image">
            <span>${product.icon}</span>
        </div>
        <div class="product-details-info">
            <h1>${product.name}</h1>
            <div class="price">$${product.price.toFixed(2)}</div>
            <p>${product.description}</p>
            <p>Category: <strong>${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</strong></p>
            
            <div class="quantity-selector">
                <button onclick="decreaseQuantity()">-</button>
                <span id="quantity">1</span>
                <button onclick="increaseQuantity()">+</button>
            </div>

            <div class="product-actions">
                <button class="btn btn-primary" onclick="addToCartWithQuantity(${product.id})">
                    <i class="fas fa-shopping-cart"></i> Add to Cart
                </button>
                <button class="wishlist-btn ${isInWishlist ? 'active' : ''}" 
                        data-wishlist-id="${product.id}" 
                        onclick="toggleWishlist(${product.id})">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
        </div>
    `;

    // Load related products
    loadRelatedProducts(product.category, product.id);
}

// Quantity Controls
function increaseQuantity() {
    const quantityEl = document.getElementById('quantity');
    if (quantityEl) {
        let quantity = parseInt(quantityEl.textContent);
        quantityEl.textContent = ++quantity;
    }
}

function decreaseQuantity() {
    const quantityEl = document.getElementById('quantity');
    if (quantityEl) {
        let quantity = parseInt(quantityEl.textContent);
        if (quantity > 1) {
            quantityEl.textContent = --quantity;
        }
    }
}

function addToCartWithQuantity(productId) {
    const quantityEl = document.getElementById('quantity');
    const quantity = quantityEl ? parseInt(quantityEl.textContent) : 1;
    const product = products.find(p => p.id === productId);
    
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ ...product, quantity });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showToast(`${quantity} x ${product.name} added to cart!`);
}

// Load Related Products
function loadRelatedProducts(category, excludeId) {
    const container = document.getElementById('relatedProducts');
    if (!container) return;

    const related = products
        .filter(p => p.category === category && p.id !== excludeId)
        .slice(0, 4);

    container.innerHTML = related.map(product => createProductCard(product)).join('');
}

// Load Cart
function loadCart() {
    const container = document.getElementById('cartItems');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <h3>Your cart is empty</h3>
                <p>Add some beautiful flowers to your cart</p>
                <a href="shop.html" class="btn btn-primary">Shop Now</a>
            </div>
        `;
        updateCartSummary();
        return;
    }

    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <span>${item.icon}</span>
            </div>
            <div class="cart-item-info">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
            </div>
            <div class="cart-item-price">$${item.price.toFixed(2)}</div>
            <div class="cart-item-actions">
                <div class="quantity-controls">
                    <button onclick="updateCartQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateCartQuantity(${item.id}, 1)">+</button>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');

    updateCartSummary();
}

// Update Cart Quantity
function updateCartQuantity(productId, change) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    loadCart();
    updateCartCount();
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    loadCart();
    updateCartCount();
    showToast('Item removed from cart');
}

// Update Cart Summary
function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = cart.length > 0 ? 5.00 : 0;
    const tax = subtotal * 0.1;
    const total = subtotal + shipping + tax;

    const subtotalEl = document.getElementById('subtotal');
    const shippingEl = document.getElementById('shipping');
    const taxEl = document.getElementById('tax');
    const totalEl = document.getElementById('total');

    if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    if (shippingEl) shippingEl.textContent = cart.length > 0 ? `$${shipping.toFixed(2)}` : '$0.00';
    if (taxEl) taxEl.textContent = `$${tax.toFixed(2)}`;
    if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
}

// Load Checkout
function loadCheckout() {
    const container = document.getElementById('orderItems');
    if (!container) return;

    if (cart.length === 0) {
        window.location.href = 'cart.html';
        return;
    }

    container.innerHTML = cart.map(item => `
        <div class="order-item">
            <div class="order-item-info">
                <h4>${item.name}</h4>
                <p>Quantity: ${item.quantity}</p>
            </div>
            <div class="order-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
        </div>
    `).join('');

    updateCheckoutSummary();
}

// Update Checkout Summary
function updateCheckoutSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = cart.length > 0 ? 5.00 : 0;
    const tax = subtotal * 0.1;
    const total = subtotal + shipping + tax;

    const subtotalEl = document.getElementById('checkoutSubtotal');
    const shippingEl = document.getElementById('checkoutShipping');
    const taxEl = document.getElementById('checkoutTax');
    const totalEl = document.getElementById('checkoutTotal');

    if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    if (shippingEl) shippingEl.textContent = cart.length > 0 ? `$${shipping.toFixed(2)}` : '$0.00';
    if (taxEl) taxEl.textContent = `$${tax.toFixed(2)}`;
    if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
}

// Setup Checkout Form
function setupCheckoutForm() {
    const form = document.getElementById('checkoutForm');
    if (!form) return;

    // Payment method toggle
    const paymentRadios = document.querySelectorAll('input[name="payment"]');
    const cardDetails = document.getElementById('cardDetails');

    paymentRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            if (cardDetails) {
                cardDetails.style.display = e.target.value === 'card' ? 'block' : 'none';
            }
        });
    });

    // Card number formatting
    const cardNumber = document.getElementById('cardNumber');
    if (cardNumber) {
        cardNumber.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\s/g, '');
            let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
            e.target.value = formattedValue;
        });
    }

    // Expiry date formatting
    const expiry = document.getElementById('expiry');
    if (expiry) {
        expiry.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.slice(0, 2) + '/' + value.slice(2, 4);
            }
            e.target.value = value;
        });
    }

    // Form submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        processOrder();
    });
}

// Process Order
function processOrder() {
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
    
    // Validate card details if card payment
    if (paymentMethod === 'card') {
        const cardNumber = document.getElementById('cardNumber').value;
        const expiry = document.getElementById('expiry').value;
        const cvv = document.getElementById('cvv').value;

        if (!cardNumber || !expiry || !cvv) {
            showToast('Please fill in all card details');
            return;
        }
    }

    // Generate order ID
    const orderId = 'FLW' + Date.now().toString().slice(-8);
    
    // Show success modal
    const modal = document.getElementById('successModal');
    const orderIdEl = document.getElementById('orderId');
    
    if (modal && orderIdEl) {
        orderIdEl.textContent = orderId;
        modal.classList.add('show');
    }

    // Clear cart
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();

    // Simulate payment processing
    showToast('Processing payment...');
}


// Load Wishlist Page
function loadWishlist() {
    const container = document.getElementById('wishlistItems');
    if (!container) return;

    if (wishlist.length === 0) {
        container.innerHTML = `
            <div class="empty-wishlist">
                <i class="fas fa-heart-broken"></i>
                <h3>Your wishlist is empty</h3>
                <p>Add some beautiful flowers to your wishlist</p>
                <a href="shop.html" class="btn btn-primary">Shop Now</a>
            </div>
        `;
        return;
    }

    container.innerHTML = wishlist.map(product => {
        // Get full product details from products array
        const fullProduct = products.find(p => p.id === product.id) || product;
        return `
        <div class="wishlist-card">
            <div class="product-image">
                <span>${fullProduct.icon || '🌸'}</span>
                <button class="remove-wishlist-btn" onclick="toggleWishlist(${fullProduct.id})">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="product-info">
                <h3>${fullProduct.name}</h3>
                <p>${fullProduct.description}</p>
                <div class="product-price">$${fullProduct.price.toFixed(2)}</div>
                <div class="product-actions">
                    <button class="add-to-cart-btn" onclick="addToCart(${fullProduct.id})">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                    <a href="product.html?id=${fullProduct.id}" class="view-details-btn">View</a>
                </div>
            </div>
        </div>
    `}).join('');
}
