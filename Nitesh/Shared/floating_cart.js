document.addEventListener('DOMContentLoaded', () => {
    // Inject HTML for Floating Cart
    const floatingCartHTML = `
        <div id="active-order-tracker" onclick="toggleOrderStatusPopup()" style="display: none;">
            <span class="pulse-dot"></span>
            <span id="active-order-text">🛵 Preparing...</span>
        </div>

        <div id="order-status-popup">
            <div class="popup-header">
                <h6 class="popup-title">Live Order Status</h6>
                <button class="btn-close-popup" onclick="toggleOrderStatusPopup()">×</button>
            </div>
            <div class="status-timeline" id="status-timeline">
                <!-- Status timeline injected here -->
            </div>
            <div class="popup-body" id="status-popup-items">
                <!-- Order items injected here -->
            </div>
            <div class="popup-footer">
                <div class="popup-total text-center" style="margin-bottom: 0; display: block;">
                    <span id="food-note" class="text-yellow small fw-bold"></span>
                </div>
            </div>
        </div>

        <div id="floating-cart-btn" onclick="toggleCartPopup()">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" class="bi bi-bag-fill" viewBox="0 0 16 16">
                <path d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1zm3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4h-3.5z"/>
            </svg>
            <span id="floating-badge" style="display: none;">0</span>
        </div>

        <div id="cart-popup">
            <div class="popup-header">
                <h6 class="popup-title">Your Cart</h6>
                <button class="btn-close-popup" onclick="toggleCartPopup()">×</button>
            </div>
            <div class="popup-body" id="popup-items">
                <!-- Items injected here -->
            </div>
            <div class="popup-footer">
                <div class="popup-total">
                    <span>Total</span>
                    <span id="popup-total-price">₹0</span>
                </div>
                <button class="btn-view-cart" onclick="window.location.href='../Cart/cart.html'">VIEW FULL CART</button>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', floatingCartHTML);
    updateFloatingCart(); // Initial render
    checkOrderStatus(); // Check for global active order
});

// Check local storage for active orders
window.checkOrderStatus = function () {
    const orderStr = localStorage.getItem('mcd_active_order');
    const tracker = document.getElementById('active-order-tracker');
    const textEl = document.getElementById('active-order-text');

    if (orderStr && tracker && textEl) {
        try {
            const order = JSON.parse(orderStr);

            let mainStatus = "";
            let pulseColor = "";

            switch (order.statusKey) {
                case "PENDING":
                    mainStatus = "⏳ Pending";
                    pulseColor = "#b0b0b0";
                    break;
                case "PREPARING":
                    mainStatus = "👨‍🍳 Preparing...";
                    pulseColor = "#ffc72c";
                    break;
                case "PACKING":
                    mainStatus = "📦 Packing...";
                    pulseColor = "#03a9f4";
                    break;
                case "READY":
                    mainStatus = "✅ Ready!";
                    pulseColor = "#4caf50";
                    break;
                case "DELIVERED":
                    mainStatus = "🛵 Delivered!";
                    pulseColor = "#9c27b0";
                    break;
            }

            tracker.style.display = 'flex';
            textEl.innerText = mainStatus;

            // Update pulse dot color
            const pulse = tracker.querySelector('.pulse-dot');
            if (pulse) pulse.style.backgroundColor = pulseColor;

            // Update open popup dynamically if it's visible
            const statusPopup = document.getElementById('order-status-popup');
            if (statusPopup && statusPopup.classList.contains('visible')) {
                renderOrderStatus();
            }
        } catch (e) {
            console.error('Error parsing order data', e);
        }
    } else if (tracker) {
        tracker.style.display = 'none';

        // Ensure status popup closes if it was open
        const statusPopup = document.getElementById('order-status-popup');
        if (statusPopup && statusPopup.classList.contains('visible')) {
            statusPopup.classList.remove('visible');
        }
    }
};

// Set interval to check status dynamically
setInterval(window.checkOrderStatus, 2000);

// Toggle Cart Popup
function toggleCartPopup() {
    const popup = document.getElementById('cart-popup');

    // Ensure status popup closes
    const statusPopup = document.getElementById('order-status-popup');
    if (statusPopup && statusPopup.classList.contains('visible')) {
        statusPopup.classList.remove('visible');
    }

    popup.classList.toggle('visible');

    // Refresh content when opening
    if (popup.classList.contains('visible')) {
        renderPopupItems();
    }
}

// Toggle Order Status Popup
function toggleOrderStatusPopup() {
    const statusPopup = document.getElementById('order-status-popup');

    // Ensure cart popup closes
    const cartPopup = document.getElementById('cart-popup');
    if (cartPopup && cartPopup.classList.contains('visible')) {
        cartPopup.classList.remove('visible');
    }

    statusPopup.classList.toggle('visible');

    if (statusPopup.classList.contains('visible')) {
        renderOrderStatus();
    }
}

// Render Order Status inside Popup
function renderOrderStatus() {
    const orderStr = localStorage.getItem('mcd_active_order');
    if (!orderStr) return;

    try {
        const order = JSON.parse(orderStr);
        const container = document.getElementById('status-popup-items');
        const timeline = document.getElementById('status-timeline');
        const noteEl = document.getElementById('food-note');

        let progress = 0;
        let mainStatus = "";
        let note = "";
        let barColor = "bg-warning";

        switch (order.statusKey) {
            case "PENDING":
                progress = 10;
                mainStatus = "Pending Confirmation";
                note = "Waiting for the restaurant to confirm your order.";
                break;
            case "PREPARING":
                progress = 25;
                mainStatus = "Preparing";
                note = "Our chefs are crafting your meal with fresh ingredients!";
                break;
            case "PACKING":
                progress = 75;
                mainStatus = "Packing";
                barColor = "bg-info";
                note = "Almost there! We are carefully packing your delicious meal.";
                break;
            case "READY":
                progress = 100;
                mainStatus = "Ready!";
                barColor = "bg-success";
                note = "Your meal is hot and ready for collection! Enjoy.";
                break;
            case "DELIVERED":
                progress = 100;
                mainStatus = "Delivered!";
                barColor = "bg-primary";
                note = "Your meal has been delivered. Please rate your experience!";
                break;
        }

        if (order.statusKey === "DELIVERED") {
            const createStars = (n) => `
                <div class="rating-stars">
                    <input type="radio" id="${n}5" name="${n}" value="5"><label for="${n}5">★</label>
                    <input type="radio" id="${n}4" name="${n}" value="4"><label for="${n}4">★</label>
                    <input type="radio" id="${n}3" name="${n}" value="3" checked><label for="${n}3">★</label>
                    <input type="radio" id="${n}2" name="${n}" value="2"><label for="${n}2">★</label>
                    <input type="radio" id="${n}1" name="${n}" value="1"><label for="${n}1">★</label>
                </div>
            `;

            timeline.innerHTML = `
                <div style="text-align:center; padding: 15px;">
                    <h4 style="color:white; font-weight:bold; margin-bottom:10px;">${mainStatus}</h4>
                    <p style="color:#b0b0b0; font-size:0.9rem; margin-bottom: 15px;">Please rate your experience:</p>
                    <div class="d-flex justify-content-between px-3 mb-2">
                        <span class="text-white small">Food:</span>${createStars('food')}
                    </div>
                    <div class="d-flex justify-content-between px-3 mb-2">
                        <span class="text-white small">Service:</span>${createStars('svc')}
                    </div>
                    <div class="d-flex justify-content-between px-3 mb-2">
                        <span class="text-white small">Quality:</span>${createStars('qty')}
                    </div>
                    <div class="d-flex justify-content-between px-3 mb-3">
                        <span class="text-white small">Taste:</span>${createStars('tst')}
                    </div>
                    <button class="btn btn-warning btn-sm w-100 fw-bold" onclick="submitOrderRating()">Submit Rating</button>
                </div>
            `;
        } else {
            timeline.innerHTML = `
                <div style="text-align:center; padding: 15px;">
                    <h4 style="color:white; font-weight:bold; margin-bottom:10px;">${mainStatus}</h4>
                    <div class="progress" style="height:10px; background:#333;">
                        <div class="progress-bar ${barColor}" style="width:${progress}%"></div>
                    </div>
                </div>
            `;
        }

        noteEl.innerText = note;

        // Header
        container.innerHTML = `
            <div class="px-3 pt-3 pb-2 border-bottom border-secondary mb-3">
                <h6 class="text-white fw-bold">Order Details</h6>
                <div class="d-flex justify-content-between small text-gray">
                    <span>Order No: ${order.id}</span>
                    <span>${order.paymentMethod || 'Online'}</span>
                </div>
            </div>
        `;

        let subtotal = 0;

        if (order.items && order.items.length > 0) {
            order.items.forEach(item => {

                // ✅ FINAL IMAGE FIX
                const imgUrl = item.image
                    ? (item.image.startsWith("http")
                        ? item.image
                        : `http://127.0.0.1:5000/static/${item.image}`)
                    : 'https://via.placeholder.com/50?text=Food';

                const itemTotal = item.price * item.quantity;
                subtotal += itemTotal;

                container.innerHTML += `
                    <div class="popup-item">
                        <img src="${imgUrl}" alt="${item.name}" class="popup-item-img"
                             onerror="this.src='https://via.placeholder.com/50?text=Food'">

                        <div class="popup-item-details">
                            <p class="popup-item-name">${item.name}</p>
                            <span class="popup-item-price">
                                ₹${item.price} x ${item.quantity}
                            </span>
                        </div>

                        <div style="font-weight:bold; color:white;">₹${itemTotal}</div>
                    </div>
                `;
            });

            const tax = Math.round(subtotal * 0.05);

            container.innerHTML += `
                <div class="text-end border-top mt-2 pt-2">
                    <p class="small text-gray">Subtotal: ₹${subtotal}</p>
                    <p class="small text-gray">Tax: ₹${tax}</p>
                    <h6 class="text-warning fw-bold">Total: ₹${subtotal + tax}</h6>
                </div>
            `;
        }

    } catch (e) {
        console.error(e);
    }
}

// Handle Order Rating Submit
window.submitOrderRating = function () {
    alert("Thank you for your valuable feedback! We truly appreciate your input.");
    localStorage.removeItem('mcd_active_order');
    const statusPopup = document.getElementById('order-status-popup');
    if (statusPopup) statusPopup.classList.remove('visible');
    const tracker = document.getElementById('active-order-tracker');
    if (tracker) tracker.style.display = 'none';
};

// Render Items inside Popup
function renderPopupItems() {
    const items = Cart.getItems();
    const container = document.getElementById('popup-items');
    const totalEl = document.getElementById('popup-total-price');

    container.innerHTML = '';
    let total = 0;

    if (items.length === 0) {
        container.innerHTML = '<div style="color: #b0b0b0; text-align: center; padding: 20px;">Cart is empty</div>';
    } else {
        items.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;

            // ✅ FIXED IMAGE
            const imgUrl = item.image
                ? (item.image.startsWith("http")
                    ? item.image
                    : `http://127.0.0.1:5000/static/${item.image}`)
                : 'https://via.placeholder.com/50?text=Food';

            container.innerHTML += `
                <div class="popup-item">
                    <img src="${imgUrl}" alt="${item.name}" class="popup-item-img"
                         onerror="this.src='https://via.placeholder.com/50?text=Food'">

                    <div class="popup-item-details">
                        <p class="popup-item-name">${item.name}</p>
                        <span class="popup-item-price">₹${item.price}</span>
                    </div>

                    <div class="popup-item-controls">
                        <button class="btn-popup-qty" onclick="Cart.updateQuantity(${item.id}, -1)">-</button>
                        <span class="text-white small fw-bold">${item.quantity}</span>
                        <button class="btn-popup-qty" onclick="Cart.updateQuantity(${item.id}, 1)">+</button>
                    </div>

                    <div style="font-weight: bold; color: white; margin-left: 10px;">₹${itemTotal}</div>

                    <button class="btn-popup-remove" onclick="Cart.remove(${item.id})">🗑</button>
                </div>
            `;
        });
    }

    totalEl.innerText = `₹${total}`;
}

// Update Badge on Button (Sync with primary cart)
function updateFloatingCart() {
    const items = Cart.getItems();
    const count = items.reduce((sum, i) => sum + i.quantity, 0);
    const badge = document.getElementById('floating-badge');

    if (badge) {
        badge.innerText = count;
        badge.style.display = count > 0 ? 'flex' : 'none';

        // If popup is open, re-render it to show live changes
        const popup = document.getElementById('cart-popup');
        if (popup && popup.classList.contains('visible')) {
            renderPopupItems();
        }
    }
}

// Listen for global cart updates (from cart.js)
window.addEventListener('cartUpdated', updateFloatingCart);
