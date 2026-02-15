// Sample Bundle Data - MTN Bundles
const bundles = [
    {
        id: 1,
        name: "MTN Lite",
        data: "1GB",
        validity: "7 Days",
        description: "Perfect for light browsing and social media",
        price: 4.60,
        icon: "📲"
    },
    {
        id: 2,
        name: "MTN Basic",
        data: "2GB",
        validity: "14 Days",
        description: "Great for regular users",
        price: 8.50,
        icon: "📱"
    },
    {
        id: 3,
        name: "MTN Standard",
        data: "3GB",
        validity: "30 Days",
        description: "Ideal for streaming and gaming",
        price: 13.50,
        icon: "🎮"
    },
    {
        id: 4,
        name: "MTN Plus",
        data: "4GB",
        validity: "30 Days",
        description: "Maximum data for all your needs",
        price: 23.50,
        icon: "⭐"
    }
];

// Current Selected Bundle
let selectedBundle = null;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderBundles();

    // Checkout Form Handler
    document.getElementById('checkoutForm').addEventListener('submit', handleCheckout);
});

// Render Bundles
function renderBundles() {
    const bundlesGrid = document.getElementById('bundlesGrid');
    bundlesGrid.innerHTML = bundles.map(bundle => `
        <div class="bundle-card">
            <div class="icon">${bundle.icon}</div>
            <h3>${bundle.name}</h3>
            <div class="data">${bundle.data}</div>
            <div class="validity">📅 ${bundle.validity}</div>
            <p class="description">${bundle.description}</p>
            <div class="bundle-price">
                <div class="price">₵${bundle.price.toFixed(2)}</div>
            </div>
            <button class="add-to-cart-btn" onclick="buyNow(${bundle.id})">
                Buy Now
            </button>
        </div>
    `).join('');
}

// Buy Now - Direct Payment
function buyNow(bundleId) {
    selectedBundle = bundles.find(b => b.id === bundleId);
    updateBundleDisplay();
    scrollToCart();
    showNotification(`${selectedBundle.name} selected - Fill form to complete your purchase!`);
}

// Update Bundle Display
function updateBundleDisplay() {
    const cartItemsDiv = document.getElementById('cartItems');
    const checkoutBtn = document.getElementById('checkoutBtn');

    if (!selectedBundle) {
        cartItemsDiv.innerHTML = '<p class="empty-cart">Select a bundle and proceed to payment</p>';
        checkoutBtn.disabled = true;
    } else {
        cartItemsDiv.innerHTML = `
            <div class="cart-item" style="pointer-events: none;">
                <div class="cart-item-info">
                    <div class="cart-item-name">${selectedBundle.name} (${selectedBundle.data})</div>
                    <div class="cart-item-price">Validity: ${selectedBundle.validity}</div>
                    <div class="cart-item-price" style="margin-top: 8px;">${selectedBundle.description}</div>
                </div>
                <div style="font-weight: bold; min-width: 100px; text-align: right; font-size: 18px;">
                    ₵${selectedBundle.price.toFixed(2)}
                </div>
            </div>
        `;
        checkoutBtn.disabled = false;
    }
}

// Handle Checkout
function handleCheckout(e) {
    e.preventDefault();

    if (!selectedBundle) {
        alert('Please select a bundle first!');
        return;
    }

    // Get only phone number
    const phone = document.getElementById('phone').value;

    if (!phone || phone.length < 10) {
        alert('Please enter a valid phone number!');
        return;
    }

    // Prepare payment data - simplified
    const paymentData = {
        phone,
        amount: selectedBundle.price,
        bundle: selectedBundle
    };

    // Process payment using Paystack Payment module
    paystackPayment.processPayment(paymentData);
}

// Handle Successful Payment (callback from payment module)
function handlePaymentSuccess(transaction) {
    // Show payment success notification
    showNotification(`✅ Payment successful! Reference: ${transaction.reference}`);

    // Reset selected bundle
    selectedBundle = null;

    // Reset form
    document.getElementById('checkoutForm').reset();

    // Update display
    updateBundleDisplay();

    // Scroll to top
    setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1000);
}

// Scroll to Cart
function scrollToCart() {
    setTimeout(() => {
        document.getElementById('checkout').scrollIntoView({ behavior: 'smooth' });
    }, 300);
}

// Toast Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: #00B894;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS animations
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
document.head.appendChild(style);

