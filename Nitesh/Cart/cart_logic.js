function renderCartPage() {
    const cartItems = Cart.getItems();
    const container = document.getElementById('cart-items-container');
    const subtotalEl = document.getElementById('subtotal');
    const taxEl = document.getElementById('tax');
    const totalEl = document.getElementById('total');

    container.innerHTML = '';

    if (!cartItems || cartItems.length === 0) {
        container.innerHTML = `
            <div class="empty-cart-msg">
                <h3>Your cart is empty 😔</h3>
                <a href="../Menu/MenuItems.html" class="btn text-yellow mt-2">Browse Menu</a>
            </div>
        `;
        subtotalEl.innerText = '₹0';
        taxEl.innerText = '₹0';
        totalEl.innerText = '₹0';
        return;
    }

    let subtotal = 0;

    cartItems.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        // ✅ FIXED IMAGE URL
        const imgUrl = item.image
            ? `http://127.0.0.1:5000/static/${item.image}`
            : 'https://via.placeholder.com/80?text=Food';
           
            console.log(imgUrl);

        const itemEl = document.createElement('div');
        itemEl.className = 'cart-item row align-items-center';

        itemEl.innerHTML = `
            // <div class="col-md-2">
            //     <img src="${imgUrl}" alt="${item.name}" class="cart-item-img"
            //          onerror="this.src='https://via.placeholder.com/80?text=Food'">
            // </div>

            <div class="col-md-4">
                <h5 class="text-white mb-1">${item.name}</h5>
                <span class="text-gray small">₹${item.price} per item</span>
            </div>

            <div class="col-md-3">
                <div class="quantity-control">
                    <button class="qty-btn" onclick="updateItemQty(${item.id}, -1)">-</button>
                    <span class="mx-2">${item.quantity}</span>
                    <button class="qty-btn" onclick="updateItemQty(${item.id}, 1)">+</button>
                </div>
            </div>

            <div class="col-md-2 text-end">
                <h5 class="text-yellow mb-0">₹${itemTotal}</h5>
            </div>

            <div class="col-md-1 text-end">
                <button class="btn btn-sm btn-link text-danger p-0" onclick="Cart.remove(${item.id})">
                    🗑
                </button>
            </div>
        `;

        container.appendChild(itemEl);
    });

    const tax = Math.round(subtotal * 0.05);
    const total = subtotal + tax;

    subtotalEl.innerText = `₹${subtotal}`;
    taxEl.innerText = `₹${tax}`;
    totalEl.innerText = `₹${total}`;
}