// Product Data
const products = [
    {
        id: 1,
        title: 'قاب سیلیکونی آیفون ۱۴ پرو',
        category: 'case',
        price: 250000,
        image: 'https://images.unsplash.com/photo-1603351154351-5cf99bc750ad?w=500&h=500&fit=crop'
    },
    {
        id: 2,
        title: 'شارژر دیواری سریع ۲۰ وات',
        category: 'charger',
        price: 450000,
        image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=500&h=500&fit=crop'
    },
    {
        id: 3,
        title: 'کابل شارژ تایپ سی ۲ متر',
        category: 'cable',
        price: 180000,
        image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=500&h=500&fit=crop'
    },
    {
        id: 4,
        title: 'هدفون بی‌سیم بلوتوثی',
        category: 'headphone',
        price: 1200000,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop'
    },
    {
        id: 5,
        title: 'پاوربانک ۲۰۰۰۰ میلی‌آمپر',
        category: 'powerbank',
        price: 950000,
        image: 'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=500&h=500&fit=crop'
    },
    {
        id: 6,
        title: 'پایه نگهدارنده خودرو مغناطیسی',
        category: 'holder',
        price: 320000,
        image: 'https://images.unsplash.com/photo-1520698108890-fbb973f8b117?w=500&h=500&fit=crop'
    },
    {
        id: 7,
        title: 'قاب چرمی سامسونگ S23',
        category: 'case',
        price: 380000,
        image: 'https://images.unsplash.com/photo-1586953229671-e293f0df4d4b?w=500&h=500&fit=crop'
    },
    {
        id: 8,
        title: 'شارژر فندکی دو پورت',
        category: 'charger',
        price: 280000,
        image: 'https://images.unsplash.com/photo-1625772452859-1c03d5bf1137?w=500&h=500&fit=crop'
    },
    {
        id: 9,
        title: 'کابل لایتنینگ اپل اورجینال',
        category: 'cable',
        price: 420000,
        image: 'https://images.unsplash.com/photo-1616469829941-c7200edec809?w=500&h=500&fit=crop'
    },
    {
        id: 10,
        title: 'هندزفری سیمی با کیفیت',
        category: 'headphone',
        price: 350000,
        image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&h=500&fit=crop'
    },
    {
        id: 11,
        title: 'پاوربانک وایرلس ۱۰۰۰۰',
        category: 'powerbank',
        price: 1100000,
        image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500&h=500&fit=crop'
    },
    {
        id: 12,
        title: 'پایه رومیزی تاشو موبایل',
        category: 'holder',
        price: 220000,
        image: 'https://images.unsplash.com/photo-1527866959252-deab85ef7d1b?w=500&h=500&fit=crop'
    },
    {
        id: 13,
        title: 'قاب شفاف ضدضربه',
        category: 'case',
        price: 190000,
        image: 'https://images.unsplash.com/photo-1585298723682-7115561c51b7?w=500&h=500&fit=crop'
    },
    {
        id: 14,
        title: 'شارژر بی‌سیم سریع',
        category: 'charger',
        price: 680000,
        image: 'https://images.unsplash.com/photo-1586816879360-004f5b0c51e3?w=500&h=500&fit=crop'
    },
    {
        id: 15,
        title: 'هدفون گیمینگ RGB',
        category: 'headphone',
        price: 1850000,
        image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&h=500&fit=crop'
    },
    {
        id: 16,
        title: 'کابل شارژ سه سر',
        category: 'cable',
        price: 210000,
        image: 'https://images.unsplash.com/photo-1563770095-39d468f9851d?w=500&h=500&fit=crop'
    }
];

// Cart State
let cart = [];

// DOM Elements
const productGrid = document.getElementById('productGrid');
const filterButtons = document.querySelectorAll('.filter-btn');
const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cartCount = document.querySelector('.cart-count');
const searchInput = document.getElementById('searchInput');

// Format Price to Persian
function formatPrice(price) {
    return price.toLocaleString('fa-IR') + ' تومان';
}

// Render Products
function renderProducts(filter = 'all', searchTerm = '') {
    let filteredProducts = products;

    if (filter !== 'all') {
        filteredProducts = products.filter(product => product.category === filter);
    }

    if (searchTerm) {
        filteredProducts = filteredProducts.filter(product =>
            product.title.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }

    productGrid.innerHTML = '';

    if (filteredProducts.length === 0) {
        productGrid.innerHTML = '<p style="text-align: center; grid-column: 1/-1; padding: 40px;">محصولی یافت نشد</p>';
        return;
    }

    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.title}" class="product-image">
            <div class="product-info">
                <div class="product-category">${getCategoryName(product.category)}</div>
                <h3 class="product-title">${product.title}</h3>
                <div class="product-price">${formatPrice(product.price)}</div>
                <button class="add-to-cart" data-id="${product.id}">
                    <i class="fas fa-cart-plus"></i> افزودن به سبد
                </button>
            </div>
        `;
        productGrid.appendChild(productCard);
    });

    // Add event listeners to add-to-cart buttons
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', () => {
            const productId = parseInt(button.getAttribute('data-id'));
            addToCart(productId);
        });
    });
}

// Get Category Name in Persian
function getCategoryName(category) {
    const categories = {
        'case': 'قاب و کاور',
        'charger': 'شارژر',
        'cable': 'کابل شارژ',
        'headphone': 'هدفون',
        'powerbank': 'پاوربانک',
        'holder': 'پایه نگهدارنده'
    };
    return categories[category] || category;
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
    showNotification('محصول به سبد خرید اضافه شد');
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

// Update Cart Display
function updateCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    cartCount.textContent = totalItems.toLocaleString('fa-IR');
    cartTotal.textContent = formatPrice(totalPrice);

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">سبد خرید خالی است</p>';
    } else {
        cartItems.innerHTML = '';
        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.title}" class="cart-item-image">
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-price">${formatPrice(item.price)} × ${item.quantity.toLocaleString('fa-IR')}</div>
                </div>
                <div class="cart-item-remove" data-id="${item.id}">
                    <i class="fas fa-trash"></i>
                </div>
            `;
            cartItems.appendChild(cartItem);
        });

        // Add event listeners to remove buttons
        document.querySelectorAll('.cart-item-remove').forEach(button => {
            button.addEventListener('click', () => {
                const productId = parseInt(button.getAttribute('data-id'));
                removeFromCart(productId);
            });
        });
    }
}

// Show Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 20px;
        background: #10b981;
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Filter Products
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        const filter = button.getAttribute('data-filter');
        renderProducts(filter, searchInput.value);
    });
});

// Search Functionality
searchInput.addEventListener('input', (e) => {
    const activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-filter');
    renderProducts(activeFilter, e.target.value);
});

// Cart Modal
cartBtn.addEventListener('click', (e) => {
    e.preventDefault();
    cartModal.classList.add('active');
});

closeCart.addEventListener('click', () => {
    cartModal.classList.remove('active');
});

cartModal.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        cartModal.classList.remove('active');
    }
});

// Checkout Button
document.querySelector('.checkout-btn').addEventListener('click', () => {
    if (cart.length === 0) {
        showNotification('سبد خرید خالی است');
        return;
    }
    alert('سفارش شما ثبت شد! به زودی با شما تماس می‌گیریم.');
    cart = [];
    updateCart();
    cartModal.classList.remove('active');
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        if (this.getAttribute('href') !== '#') {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    });
});

// Active Navigation on Scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Initialize
renderProducts();

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(-100%);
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
            transform: translateX(-100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
