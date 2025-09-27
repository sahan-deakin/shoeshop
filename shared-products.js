// product list
const products = {
    featured: [
        {
            id: 1,
            name: 'Premium Leather Boots',
            price: 129.99,
            image: 'https://images.unsplash.com/photo-1542280756-74b2f55e73ab?auto=format&fit=crop&w=400&q=80',
            category: ["Men's Shoes"]
        },
        {
            id: 2,
            name: 'Elegant High Heels',
            price: 89.99,
            image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=400&q=80',
            category: ["Women's Shoes"]
        },
        {
            id: 3,
            name: 'Running Shoes',
            price: 79.99,
            image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=400&q=80',
            category: ["Sport Shoes"]
        }
    ],
    all: [
        {
            id: 1,
            name: 'Premium Leather Boots',
            price: 129.99,
            image: 'https://images.unsplash.com/photo-1542280756-74b2f55e73ab?auto=format&fit=crop&w=400&q=80',
            category: ["Men's Shoes"]
        },
        {
            id: 2,
            name: 'Elegant High Heels',
            price: 89.99,
            image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=400&q=80',
            category: ["Women's Shoes"]
        },
        {
            id: 3,
            name: 'Running Shoes',
            price: 79.99,
            image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=400&q=80',
            category: ["Sport Shoes"]
        },
        {
            id: 4,
            name: 'Classic Loafers',
            price: 99.99,
            image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=400&q=80',
            category: ["Loafers"]
        },
        {
            id: 5,
            name: 'Kids Sneakers',
            price: 49.99,
            image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=400&q=80',
            category: ["Kids Shoes"]
        },
        {
            id: 6,
            name: 'Basketball Shoes',
            price: 119.99,
            image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80',
            category: ["Sport Shoes"]
        },
        {
            id: 7,
            name: 'Office Dress Shoes',
            price: 139.99,
            image: 'https://images.unsplash.com/photo-1603191659812-ee978eeeef76?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            category: ["Office Wears"]
        },
        {
            id: 8,
            name: 'Women Sandals',
            price: 69.99,
            image: 'https://images.unsplash.com/photo-1603487742293-ccb3eafe20ea?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            category: ["Sandals"]
        },
        {
            id: 9,
            name: 'Leather Wallet',
            price: 39.99,
            image: 'https://images.unsplash.com/photo-1535486648131-54a1558cb3fc?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            category: ["Accessories"]
        },
        {
            id: 10,
            name: 'Formal Oxford Shoes',
            price: 149.99,
            image: 'https://images.unsplash.com/photo-1603191659812-ee978eeeef76?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            category: ["Men's Shoes", "Office Wears"]
        },
        {
            id: 11,
            name: 'Athletic Running Shoes',
            price: 89.99,
            image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=400&q=80',
            category: ["Sport Shoes"]
        },
        {
            id: 12,
            name: 'Casual Loafers',
            price: 79.99,
            image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=400&q=80',
            category: ["Loafers"]
        }
    ]
};

const categories = [
    "Men's Shoes",
    "Women's Shoes",
    "Loafers",
    "Kids Shoes",
    "Sport Shoes",
    "Office Wears",
    "Sandals",
    "Accessories"
];

let cart = JSON.parse(localStorage.getItem('goldenStepsCart')) || [];

// Function to save cart to localStorage
function saveCartToStorage() {
    localStorage.setItem('goldenStepsCart', JSON.stringify(cart));
}

// Function to add product to cart
function addToCart(productId, quantity = 1) {
    const product = getAllProducts().find(p => p.id == productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id == productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity,
            discount: product.discount,
            category: product.category
        });
    }
    
    saveCartToStorage();
    updateCartCount();
    return true;
}

// Function to remove product from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id != productId);
    saveCartToStorage();
    updateCartCount();
}

// Function to update product quantity in cart
function updateCartQuantity(productId, quantity) {
    const item = cart.find(item => item.id == productId);
    if (item) {
        item.quantity = quantity;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCartToStorage();
        }
    }
    updateCartCount();
}

// Function to clear cart
function clearCart() {
    cart = [];
    saveCartToStorage();
    updateCartCount();
}

// Function to get cart items
function getCartItems() {
    return [...cart];
}

// Function to get cart total
function getCartTotal() {
    return cart.reduce((total, item) => {
        const itemPrice = item.price * (1 - (item.discount || 0) / 100);
        return total + (itemPrice * item.quantity);
    }, 0);
}

// Function to get cart count
function getCartCount() {
    return cart.reduce((count, item) => count + item.quantity, 0);
}

// Function to update cart count in UI
function updateCartCount() {
    const cartCountElements = document.querySelectorAll('#cart-count, .cart-count');
    const count = getCartCount();
    cartCountElements.forEach(el => {
        el.textContent = count;
    });
}

// Function to get all products
function getAllProducts() {
    return products.all;
}

// Function to get featured products
function getFeaturedProducts() {
    return products.featured;
}

function getProductsByCategory(category) {
    return products.all.filter(product => 
        product.category.some(cat => 
            cat.toLowerCase().includes(category.toLowerCase())));
}

// Function to get all unique categories
function getAllCategories() {
    return categories;
}

// Function to render products
function renderProducts(productsArray, containerId, isFeatured = false) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    let productsHTML = '';
    
    productsArray.forEach(product => {
        const discountedPrice = product.discount > 0 
            ? (product.price * (1 - product.discount / 100)).toFixed(2)
            : null;
            
        productsHTML += `
            <div class="col-md-${isFeatured ? '4' : '3'} mb-4">
                <div class="card product-card h-100">
                    ${product.discount > 0 ? `<span class="badge bg-danger position-absolute top-0 end-0 m-2">${product.discount}% OFF</span>` : ''}
                    <img src="${product.image}" class="card-img-top product-image" alt="${product.name}">
                    <div class="card-body">
                        <h5 class="card-title">${product.name}</h5>
                        <p class="card-text">
                            ${discountedPrice 
                                ? `<span class="text-muted text-decoration-line-through">$${product.price.toFixed(2)}</span>
                                   <span class="fw-bold text-danger">$${discountedPrice}</span>`
                                : `<span class="fw-bold">$${product.price.toFixed(2)}</span>`
                            }
                        </p>
                        <p class="card-text">
                            <small class="text-muted">${product.category.join(', ')}</small>
                        </p>
                        <div class="d-grid gap-2">
                            <button class="btn btn-outline-primary add-to-cart" data-id="${product.id}">Add to Cart</button>
                            <button class="btn btn-outline-secondary view-details" data-id="${product.id}">View Details</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = productsHTML;
    
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const productId = this.getAttribute('data-id');
            addToCart(productId);
            alert('Product added to cart!');
        });
    });
}

// Function to render cart items
function renderCartItems(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    const cartItems = getCartItems();
    
    if (cartItems.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <i class="bi bi-cart-x"></i>
                <h3>Your cart is empty</h3>
                <p>Looks like you haven't added anything to your cart yet.</p>
                <a href="products.html" class="btn btn-primary mt-3">Continue Shopping</a>
            </div>
        `;
        return;
    }
    
    let cartHTML = '';
    let subtotal = 0;
    
    cartItems.forEach(item => {
        const itemPrice = item.price * (1 - (item.discount || 0) / 100);
        const itemTotal = itemPrice * item.quantity;
        subtotal += itemTotal;
        
        cartHTML += `
            <div class="cart-item">
                <div class="row">
                    <div class="col-md-3">
                        <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                    </div>
                    <div class="col-md-6">
                        <h5>${item.name}</h5>
                        <p class="text-muted">${item.category.join(', ')}</p>
                        <p class="mb-1"><strong>$${itemPrice.toFixed(2)}</strong></p>
                        ${item.discount > 0 ? `<p class="text-success">${item.discount}% discount applied</p>` : ''}
                    </div>
                    <div class="col-md-3">
                        <div class="d-flex justify-content-between align-items-start">
                            <div class="quantity-control">
                                <button class="quantity-btn decrease" data-id="${item.id}">-</button>
                                <input type="number" class="quantity-input" value="${item.quantity}" min="1" data-id="${item.id}">
                                <button class="quantity-btn increase" data-id="${item.id}">+</button>
                            </div>
                            <button class="remove-item" data-id="${item.id}"><i class="bi bi-trash"></i></button>
                        </div>
                        <div class="mt-3 text-end">
                            <h5>$${itemTotal.toFixed(2)}</h5>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
    
    const tax = subtotal * 0.1; // 10% tax
    const total = subtotal + tax;
    
    container.innerHTML = cartHTML;
    
    // Update order summary
    const orderSummary = document.querySelector('.summary-card');
    if (orderSummary) {
        orderSummary.querySelector('.subtotal').textContent = `$${subtotal.toFixed(2)}`;
        orderSummary.querySelector('.tax').textContent = `$${tax.toFixed(2)}`;
        orderSummary.querySelector('.total').textContent = `$${total.toFixed(2)}`;
        orderSummary.querySelector('.cart-count').textContent = getCartCount();
    }
    
    // Add event listeners
    document.querySelectorAll('.decrease').forEach(button => {
        button.addEventListener('click', function() {
            const productId = this.getAttribute('data-id');
            const input = document.querySelector(`.quantity-input[data-id="${productId}"]`);
            const newQuantity = parseInt(input.value) - 1;
            
            if (newQuantity >= 1) {
                input.value = newQuantity;
                updateCartQuantity(productId, newQuantity);
                renderCartItems(containerId);
            }
        });
    });
    
    document.querySelectorAll('.increase').forEach(button => {
        button.addEventListener('click', function() {
            const productId = this.getAttribute('data-id');
            const input = document.querySelector(`.quantity-input[data-id="${productId}"]`);
            const newQuantity = parseInt(input.value) + 1;
            
            input.value = newQuantity;
            updateCartQuantity(productId, newQuantity);
            renderCartItems(containerId);
        });
    });
    
    document.querySelectorAll('.quantity-input').forEach(input => {
        input.addEventListener('change', function() {
            const productId = this.getAttribute('data-id');
            const newQuantity = parseInt(this.value);
            
            if (newQuantity >= 1) {
                updateCartQuantity(productId, newQuantity);
                renderCartItems(containerId);
            } else {
                this.value = 1;
            }
        });
    });
    
    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', function() {
            const productId = this.getAttribute('data-id');
            removeFromCart(productId);
            renderCartItems(containerId);
        });
    });
}

// Initialize cart count on page load
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
});