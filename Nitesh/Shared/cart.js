const Cart = {
    key: 'zenden_cart',

    // Initialize the cart
    init() {
        if (!localStorage.getItem(this.key)) {
            localStorage.setItem(this.key, JSON.stringify([]));
        }
        this.updateBadge();

        // Listen for custom event to update badge from other scripts
        window.addEventListener('cartUpdated', () => this.updateBadge());
    },

    // Get current cart items
    getItems() {
        return JSON.parse(localStorage.getItem(this.key));
    },

    // Add item to cart
    add(item) {
        let cart = this.getItems();
        const existingItem = cart.find(i => i.id === item.id);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...item, quantity: 1 });
        }

        this.save(cart);
        this.updateBadge();

        // Optional: Show a toast or alert
        // alert(`${item.name} added to cart!`);
    },

    // Save cart to local storage
    save(cart) {
        localStorage.setItem(this.key, JSON.stringify(cart));
        window.dispatchEvent(new Event('cartUpdated'));
    },

    // Update item quantity
    updateQuantity(id, change) {
        let cart = this.getItems();
        const item = cart.find(i => i.id === id);

        if (item) {
            item.quantity += change;
            if (item.quantity <= 0) {
                cart = cart.filter(i => i.id !== id);
            }
        }

        this.save(cart);
        this.updateBadge(); // Badge update handles total count
    },

    // Remove item completely
    remove(id) {
        let cart = this.getItems();
        cart = cart.filter(i => i.id !== id);
        this.save(cart);
        this.updateBadge();
    },

    // Clear cart (for checkout)
    clear() {
        this.save([]);
        this.updateBadge();
    },

    // Update the navbar badge
    updateBadge() {
        const cart = this.getItems();
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

        const badgeElement = document.getElementById('cart-count');
        if (badgeElement) {
            badgeElement.textContent = totalItems;
            badgeElement.style.display = totalItems > 0 ? 'inline-block' : 'none';
        }
    }
};

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    Cart.init();
});

// Re-run init when navbar loads (since it's dynamically injected)
window.addEventListener('navbarLoaded', () => {
    Cart.updateBadge();
});
