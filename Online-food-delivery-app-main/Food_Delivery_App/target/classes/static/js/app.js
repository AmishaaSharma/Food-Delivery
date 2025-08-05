// Food Delivery App JavaScript

// Global variables
let currentUser = null;
let cart = [];
let restaurants = [];
let menuItems = [];

// API Base URL
const API_BASE_URL = 'http://localhost:8008';

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    loadInitialData();
});

// Initialize the application
function initializeApp() {
    // Check if user is logged in
    const userToken = localStorage.getItem('userToken');
    if (userToken) {
        currentUser = JSON.parse(localStorage.getItem('userData'));
        updateUIForLoggedInUser();
    }
    
    // Load cart from localStorage
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount();
    }
}

// Setup event listeners
function setupEventListeners() {
    // Navigation buttons
    document.getElementById('loginBtn').addEventListener('click', showLoginModal);
    document.getElementById('signupBtn').addEventListener('click', showSignupModal);
    document.getElementById('cartBtn').addEventListener('click', showCartModal);
    
    // Form submissions
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('signupForm').addEventListener('submit', handleSignup);
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Load initial data
async function loadInitialData() {
    try {
        await Promise.all([
            loadRestaurants(),
            loadMenuItems()
        ]);
    } catch (error) {
        console.error('Error loading initial data:', error);
        showNotification('Error loading data. Please refresh the page.', 'error');
    }
}

// Load restaurants
async function loadRestaurants() {
    try {
        const response = await fetch(`${API_BASE_URL}/restaurant/view/all`);
        if (response.ok) {
            restaurants = await response.json();
            displayRestaurants();
        } else {
            // If no restaurants found, show sample data
            restaurants = getSampleRestaurants();
            displayRestaurants();
        }
    } catch (error) {
        console.error('Error loading restaurants:', error);
        restaurants = getSampleRestaurants();
        displayRestaurants();
    }
}

// Load menu items
async function loadMenuItems() {
    try {
        const response = await fetch(`${API_BASE_URL}/item/viewall`);
        if (response.ok) {
            menuItems = await response.json();
            displayMenuItems();
        } else {
            // If no menu items found, show sample data
            menuItems = getSampleMenuItems();
            displayMenuItems();
        }
    } catch (error) {
        console.error('Error loading menu items:', error);
        menuItems = getSampleMenuItems();
        displayMenuItems();
    }
}

// Display restaurants
function displayRestaurants() {
    const container = document.getElementById('restaurantsList');
    container.innerHTML = '';
    
    restaurants.forEach((restaurant, index) => {
        const restaurantCard = document.createElement('div');
        restaurantCard.className = 'col-lg-4 col-md-6 mb-4 fade-in-up';
        restaurantCard.style.animationDelay = `${index * 0.1}s`;
        
        restaurantCard.innerHTML = `
            <div class="restaurant-card hover-lift">
                <img src="${restaurant.image || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'}" 
                     alt="${restaurant.restaurantName}" class="hover-scale">
                <h5 class="fw-bold mb-2">${restaurant.restaurantName}</h5>
                <p class="text-muted mb-2">
                    <i class="fas fa-user me-2"></i>${restaurant.managerName || 'Manager'}
                </p>
                <p class="text-muted mb-3">
                    <i class="fas fa-phone me-2"></i>${restaurant.contactNumber || 'Contact'}
                </p>
                <button class="btn btn-primary w-100" onclick="viewRestaurantMenu(${restaurant.restaurantId})">
                    <i class="fas fa-utensils me-2"></i>View Menu
                </button>
            </div>
        `;
        
        container.appendChild(restaurantCard);
    });
}

// Display menu items
function displayMenuItems() {
    const container = document.getElementById('menuList');
    container.innerHTML = '';
    
    menuItems.forEach((item, index) => {
        const menuCard = document.createElement('div');
        menuCard.className = 'col-lg-4 col-md-6 mb-4 fade-in-up';
        menuCard.style.animationDelay = `${index * 0.1}s`;
        
        menuCard.innerHTML = `
            <div class="menu-item-card hover-lift">
                <span class="category">${item.category?.categoryName || 'Food'}</span>
                <img src="${item.image || 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'}" 
                     alt="${item.itemName}" class="hover-scale">
                <h5 class="fw-bold mb-2">${item.itemName}</h5>
                <p class="text-muted mb-2">Quantity: ${item.quantity || 1}</p>
                <div class="d-flex justify-content-between align-items-center">
                    <span class="price">$${(item.cost || 0).toFixed(2)}</span>
                    <button class="btn btn-success" onclick="addToCart(${item.itemId})">
                        <i class="fas fa-plus me-2"></i>Add to Cart
                    </button>
                </div>
            </div>
        `;
        
        container.appendChild(menuCard);
    });
}

// Sample data for demonstration
function getSampleRestaurants() {
    return [
        {
            restaurantId: 1,
            restaurantName: "Pizza Palace",
            managerName: "John Smith",
            contactNumber: "+1 (555) 123-4567",
            image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
        },
        {
            restaurantId: 2,
            restaurantName: "Burger House",
            managerName: "Sarah Johnson",
            contactNumber: "+1 (555) 234-5678",
            image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
        },
        {
            restaurantId: 3,
            restaurantName: "Sushi Express",
            managerName: "Mike Chen",
            contactNumber: "+1 (555) 345-6789",
            image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
        }
    ];
}

function getSampleMenuItems() {
    return [
        {
            itemId: 1,
            itemName: "Margherita Pizza",
            cost: 12.99,
            quantity: 1,
            category: { categoryName: "Pizza" },
            image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
        },
        {
            itemId: 2,
            itemName: "Classic Burger",
            cost: 9.99,
            quantity: 1,
            category: { categoryName: "Burger" },
            image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
        },
        {
            itemId: 3,
            itemName: "California Roll",
            cost: 15.99,
            quantity: 1,
            category: { categoryName: "Sushi" },
            image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
        },
        {
            itemId: 4,
            itemName: "Chicken Wings",
            cost: 11.99,
            quantity: 1,
            category: { categoryName: "Appetizer" },
            image: "https://images.unsplash.com/photo-1567620832904-9d64b45c8dc4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
        },
        {
            itemId: 5,
            itemName: "Caesar Salad",
            cost: 8.99,
            quantity: 1,
            category: { categoryName: "Salad" },
            image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
        },
        {
            itemId: 6,
            itemName: "Chocolate Cake",
            cost: 6.99,
            quantity: 1,
            category: { categoryName: "Dessert" },
            image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
        }
    ];
}

// Modal functions
function showLoginModal() {
    const modal = new bootstrap.Modal(document.getElementById('loginModal'));
    modal.show();
}

function showSignupModal() {
    const modal = new bootstrap.Modal(document.getElementById('signupModal'));
    modal.show();
}

function showCartModal() {
    displayCart();
    const modal = new bootstrap.Modal(document.getElementById('cartModal'));
    modal.show();
}

// Handle login
async function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    try {
        const response = await fetch(`${API_BASE_URL}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email: email,
                password: password
            })
        });
        
        if (response.ok) {
            const data = await response.json();
            currentUser = { email: email };
            localStorage.setItem('userToken', data);
            localStorage.setItem('userData', JSON.stringify(currentUser));
            
            updateUIForLoggedInUser();
            bootstrap.Modal.getInstance(document.getElementById('loginModal')).hide();
            showNotification('Login successful!', 'success');
        } else {
            showNotification('Login failed. Please check your credentials.', 'error');
        }
    } catch (error) {
        console.error('Login error:', error);
        showNotification('Login failed. Please try again.', 'error');
    }
}

// Handle signup
async function handleSignup(e) {
    e.preventDefault();
    
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const mobile = document.getElementById('signupMobile').value;
    
    try {
        const response = await fetch(`${API_BASE_URL}/signup`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                fullName: name,
                email: email,
                password: password,
                mobileNumber: mobile
            })
        });
        
        if (response.ok) {
            bootstrap.Modal.getInstance(document.getElementById('signupModal')).hide();
            showNotification('Sign up successful! Please login.', 'success');
        } else {
            showNotification('Sign up failed. Please try again.', 'error');
        }
    } catch (error) {
        console.error('Signup error:', error);
        showNotification('Sign up failed. Please try again.', 'error');
    }
}

// Update UI for logged in user
function updateUIForLoggedInUser() {
    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');
    
    loginBtn.innerHTML = `<i class="fas fa-user me-1"></i>${currentUser.email}`;
    loginBtn.onclick = logout;
    
    signupBtn.innerHTML = `<i class="fas fa-sign-out-alt me-1"></i>Logout`;
    signupBtn.onclick = logout;
}

// Logout function
function logout() {
    currentUser = null;
    localStorage.removeItem('userToken');
    localStorage.removeItem('userData');
    
    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');
    
    loginBtn.innerHTML = `<i class="fas fa-sign-in-alt me-1"></i>Login`;
    loginBtn.onclick = showLoginModal;
    
    signupBtn.innerHTML = `<i class="fas fa-user-plus me-1"></i>Sign Up`;
    signupBtn.onclick = showSignupModal;
    
    showNotification('Logged out successfully!', 'success');
}

// Add to cart
function addToCart(itemId) {
    const item = menuItems.find(item => item.itemId === itemId);
    if (!item) return;
    
    const existingItem = cart.find(cartItem => cartItem.itemId === itemId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...item,
            quantity: 1
        });
    }
    
    updateCartCount();
    saveCart();
    showNotification(`${item.itemName} added to cart!`, 'success');
}

// Update cart count
function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Display cart
function displayCart() {
    const cartContainer = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="text-center py-5">
                <i class="fas fa-shopping-cart fa-3x text-muted mb-3"></i>
                <h5 class="text-muted">Your cart is empty</h5>
                <p class="text-muted">Add some delicious items to get started!</p>
            </div>
        `;
        cartTotal.textContent = '0.00';
        return;
    }
    
    cartContainer.innerHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.cost * item.quantity;
        total += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image || 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'}" 
                 alt="${item.itemName}">
            <div class="cart-item-details">
                <h6 class="mb-1">${item.itemName}</h6>
                <p class="text-muted mb-1">$${item.cost.toFixed(2)} each</p>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="updateQuantity(${item.itemId}, -1)">-</button>
                    <span class="fw-bold">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.itemId}, 1)">+</button>
                </div>
            </div>
            <div class="cart-item-price">
                $${itemTotal.toFixed(2)}
            </div>
            <button class="btn btn-outline-danger btn-sm ms-2" onclick="removeFromCart(${item.itemId})">
                <i class="fas fa-trash"></i>
            </button>
        `;
        
        cartContainer.appendChild(cartItem);
    });
    
    cartTotal.textContent = total.toFixed(2);
}

// Update quantity
function updateQuantity(itemId, change) {
    const item = cart.find(item => item.itemId === itemId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(itemId);
    } else {
        updateCartCount();
        saveCart();
        displayCart();
    }
}

// Remove from cart
function removeFromCart(itemId) {
    cart = cart.filter(item => item.itemId !== itemId);
    updateCartCount();
    saveCart();
    displayCart();
    showNotification('Item removed from cart!', 'success');
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Checkout function
function checkout() {
    if (!currentUser) {
        showNotification('Please login to checkout!', 'error');
        return;
    }
    
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'error');
        return;
    }
    
    // Here you would typically send the order to the backend
    showNotification('Order placed successfully! Thank you for your order.', 'success');
    cart = [];
    updateCartCount();
    saveCart();
    displayCart();
    bootstrap.Modal.getInstance(document.getElementById('cartModal')).hide();
}

// Utility functions
function scrollToRestaurants() {
    document.getElementById('restaurants').scrollIntoView({ behavior: 'smooth' });
}

function scrollToMenu() {
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
}

function viewRestaurantMenu(restaurantId) {
    // Filter menu items by restaurant (in a real app, you'd have restaurant-specific menus)
    const restaurant = restaurants.find(r => r.restaurantId === restaurantId);
    if (restaurant) {
        showNotification(`Viewing menu for ${restaurant.restaurantName}`, 'info');
        scrollToMenu();
    }
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `alert alert-${type === 'error' ? 'danger' : type} alert-dismissible fade show position-fixed`;
    notification.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
    notification.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

// Add smooth scrolling for all internal links
document.addEventListener('click', function(e) {
    if (e.target.tagName === 'A' && e.target.getAttribute('href').startsWith('#')) {
        e.preventDefault();
        const targetId = e.target.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
});

// Add loading states to buttons
function setButtonLoading(button, loading = true) {
    if (loading) {
        button.disabled = true;
        button.innerHTML = '<span class="loading-spinner me-2"></span>Loading...';
    } else {
        button.disabled = false;
        button.innerHTML = button.getAttribute('data-original-text') || button.innerHTML;
    }
}

// Add intersection observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
        }
    });
}, observerOptions);

// Observe all cards for animation
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.restaurant-card, .menu-item-card');
    cards.forEach(card => observer.observe(card));
}); 