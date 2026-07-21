// ================= INIT =================
document.addEventListener('DOMContentLoaded', () => {
    loadOrderSummary();
});

// ================= LOAD ORDER SUMMARY =================
function loadOrderSummary() {
    const cartItems = Cart.getItems();

    const container = document.getElementById('order-summary-items');
    const subtotalEl = document.getElementById('summary-subtotal');
    const taxEl = document.getElementById('summary-tax');
    const totalEl = document.getElementById('summary-total');

    if (!cartItems || cartItems.length === 0) {
        window.location.href = '../Menu/MenuItems.html';
        return;
    }

    let subtotal = 0;
    container.innerHTML = '';

    cartItems.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        container.innerHTML += `
            <div class="order-item-row d-flex justify-content-between align-items-center">
                <div class="d-flex align-items-center gap-3">
                    <div class="text-yellow fw-bold">${item.quantity}x</div>
                    <div>
                        <div class="text-white fw-medium">${item.name}</div>
                        <div class="text-gray small">₹${item.price} each</div>
                    </div>
                </div>
                <div class="text-white fw-bold">₹${itemTotal}</div>
            </div>
        `;
    });

    const tax = Math.round(subtotal * 0.05);
    const total = subtotal + tax;

    window.currentOrderTotal = total;

    subtotalEl.innerText = `₹${subtotal}`;
    taxEl.innerText = `₹${tax}`;
    totalEl.innerText = `₹${total}`;
}

// ================= PLACE ORDER =================
function placeOrder() {
    const form = document.getElementById('billing-form');

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const isUpi = document.getElementById('upi').checked;

    if (isUpi) {
        document.getElementById('upi-pay-amount').innerText = `₹${window.currentOrderTotal}`;
        const modal = new bootstrap.Modal(document.getElementById('upiPaymentModal'));
        modal.show();
    } else {
        processPayment('Cash on Delivery');
    }
}

// ================= PROCESS PAYMENT =================
async function processPayment(methodOverride) {

    const cartItems = Cart.getItems();

    const isUpi = document.getElementById('upi').checked;
    const paymentMethod = methodOverride || (isUpi ? 'UPI' : 'Cash on Delivery');

    // Validate UPI ID (optional)
    if (isUpi && !methodOverride) {
        const idTabActive = document.getElementById('id-tab').classList.contains('active');
        const upiId = document.getElementById('upiIdInput').value;

        if (idTabActive && !upiId.trim()) {
            alert('Please enter a valid UPI ID');
            return;
        }
    }

    // Button loading
    let btn = document.querySelector('.btn-place-order');
    let originalText = btn.innerText;

    if (window.showFoodLoader) {
        window.showFoodLoader('Processing Payment...');
    } else {
        btn.innerText = "Processing...";
    }
    btn.disabled = true;

    // ================= CALL BACKEND =================
    const orderData = {
        name: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value,
        payment_method: paymentMethod,
        items: cartItems
    };

    try {
        const res = await fetch("http://127.0.0.1:5000/api/order", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(orderData)
        });

        const result = await res.json();

        console.log("Order Response:", result);

        // Close UPI modal if open
        const upiModal = bootstrap.Modal.getInstance(document.getElementById('upiPaymentModal'));
        if (upiModal) upiModal.hide();

        if (window.hideFoodLoader) window.hideFoodLoader();

        // Save order status globally
        const orderId = result.txn_id || ("TXN" + Math.floor(Math.random() * 100000));
        localStorage.setItem('mcd_active_order', JSON.stringify({
            id: orderId,
            statusKey: 'PENDING',
            time: Date.now(),
            items: cartItems,
            paymentMethod: paymentMethod
        }));

        generateBillReceipt(result);

        Cart.clear();

    } catch (err) {
        console.error("Order Error:", err);
        if (window.hideFoodLoader) window.hideFoodLoader();
        alert("Order failed. Please try again.");
    }

    btn.innerText = originalText;
    btn.disabled = false;
}

// ================= RECEIPT =================
function generateBillReceipt(data) {

    const date = new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short'
    });

    document.getElementById('receipt-txn-id').innerText = data.txn_id;
    document.getElementById('receipt-name').innerText = data.name;
    document.getElementById('receipt-date').innerText = date;
    document.getElementById('receipt-method').innerText = data.payment_method;
    document.getElementById('receipt-total').innerText = `₹${data.total}`;

    const itemsContainer = document.getElementById('receipt-items');
    itemsContainer.innerHTML = '';

    data.items.forEach(item => {
        const itemTotal = item.price * item.quantity;

        itemsContainer.innerHTML += `
            <div class="d-flex justify-content-between mb-1 small text-dark">
                <span>${item.quantity}x ${item.name}</span>
                <span class="fw-bold">₹${itemTotal}</span>
            </div>
        `;
    });

    const modal = new bootstrap.Modal(document.getElementById('billReceiptModal'));
    modal.show();
}