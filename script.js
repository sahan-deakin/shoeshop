document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('last-update').textContent = new Date().toLocaleDateString();

    if (document.getElementById('featured-products')) {
        renderProducts(getFeaturedProducts(), 'featured-products', true);
    }

    if (document.getElementById('all-products')) {
        renderProducts(getAllProducts(), 'all-products', false);
        initializeCategoryFilters();
    }
    
    if (document.getElementById('cart-items')) {
        renderCartItems('cart-items');
        setupCartEventListeners();
    }
    
    if (document.getElementById('contactForm')) {
        setupFormValidation();
    }
    
    addHoverEffects();

    updateCartCount();
});

// Initialize category filters
function initializeCategoryFilters() {
    const categories = getAllCategories();
    const categoryContainer = document.getElementById('category-filters');
    
    if (categoryContainer) {
        let categoriesHTML = '';
        
        categories.forEach(category => {
            categoriesHTML += `
                <div class="form-check">
                    <input class="form-check-input filter-category" type="checkbox" value="${category}" id="cat-${category.toLowerCase()}">
                    <label class="form-check-label" for="cat-${category.toLowerCase()}">${category}</label>
                </div>
            `;
        });
        
        categoryContainer.innerHTML = categoriesHTML;
        
        // Add event listeners for filtering
        document.getElementById('apply-filters').addEventListener('click', applyFilters);
        document.getElementById('reset-filters').addEventListener('click', resetFilters);
    }
}

// Apply filters to products
function applyFilters() {
    const selectedCategories = Array.from(document.querySelectorAll('.filter-category:checked'))
        .map(checkbox => checkbox.value);
    
    const priceRange = document.getElementById('price-slider').value;
    
    let filteredProducts = getAllProducts();
    
    // Filter by category
    if (selectedCategories.length > 0) {
        filteredProducts = filteredProducts.filter(product => 
            product.category.some(cat => selectedCategories.includes(cat))
        );
    }
    
    // Filter by price
    filteredProducts = filteredProducts.filter(product => {
        const price = product.price * (1 - (product.discount || 0) / 100);
        return price <= priceRange;
    });
    
    // Filter by discount
    const discountFilters = Array.from(document.querySelectorAll('.filter-discount:checked'))
        .map(checkbox => parseInt(checkbox.value));
    
    if (discountFilters.length > 0) {
        const minDiscount = Math.min(...discountFilters);
        filteredProducts = filteredProducts.filter(product => product.discount >= minDiscount);
    }
    
    // Sort products
    const sortOption = document.getElementById('sort-products').value;
    switch(sortOption) {
        case 'price-low':
            filteredProducts.sort((a, b) => {
                const priceA = a.price * (1 - (a.discount || 0) / 100);
                const priceB = b.price * (1 - (b.discount || 0) / 100);
                return priceA - priceB;
            });
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => {
                const priceA = a.price * (1 - (a.discount || 0) / 100);
                const priceB = b.price * (1 - (b.discount || 0) / 100);
                return priceB - priceA;
            });
            break;
        case 'name':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'discount':
            filteredProducts.sort((a, b) => (b.discount || 0) - (a.discount || 0));
            break;
    }
    
    renderProducts(filteredProducts, 'all-products', false);
}

// Reset filters
function resetFilters() {
    document.querySelectorAll('.filter-category, .filter-discount').forEach(checkbox => {
        checkbox.checked = false;
    });
    
    document.getElementById('price-slider').value = 200;
    document.getElementById('price-value').textContent = '$200';
    
    document.getElementById('sort-products').value = 'default';
    
    renderProducts(getAllProducts(), 'all-products', false);
}

// Setup cart event listeners
function setupCartEventListeners() {
    // Clear cart button
    const clearCartBtn = document.getElementById('clear-cart');
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to clear your cart?')) {
                clearCart();
                renderCartItems('cart-items');
            }
        });
    }
    
    // Checkout button
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            alert('Proceeding to checkout. This would redirect to a checkout page in a real application.');
        });
    }
}

// Add hover effects to elements
function addHoverEffects() {
    const categoryCards = document.querySelectorAll('.category-card');
    
    categoryCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.boxShadow = '0 8px 16px rgba(0,0,0,0.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = '0 4px 8px rgba(0,0,0,0.1)';
        });
    });
    
    // Add hover effect to product cards
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 8px 16px rgba(0,0,0,0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.boxShadow = '0 4px 8px rgba(0,0,0,0.1)';
        });
    });
}

// References
// https://forum.freecodecamp.org/t/addeventlistener-executing-after-rest-of-js/456856