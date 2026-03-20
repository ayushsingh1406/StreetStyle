// Cart implementation using LocalStorage
class ShoppingCart {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('streetstyle_cart')) || [];
        this.init();
    }

    init() {
        this.updateCartCount();
        this.renderCartItems();
    }

    save() {
        localStorage.setItem('streetstyle_cart', JSON.stringify(this.items));
        this.updateCartCount();
        this.renderCartItems();
    }

    add(product, quantity = 1) {
        const existing = this.items.find(i => i.id === product.id);
        if (existing) {
            existing.quantity += quantity;
        } else {
            this.items.push({ ...product, quantity });
        }
        this.save();
        this.openCart();
    }

    remove(id) {
        this.items = this.items.filter(i => i.id !== id);
        this.save();
    }

    updateQuantity(id, quantity) {
        const item = this.items.find(i => i.id === id);
        if (item) {
            item.quantity = Math.max(1, quantity);
            this.save();
        }
    }

    getTotal() {
        return this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    }

    updateCartCount() {
        const count = this.items.reduce((sum, item) => sum + item.quantity, 0);
        const countElements = document.querySelectorAll('.cart-count-badge');
        countElements.forEach(el => {
            el.textContent = count;
            el.style.display = count > 0 ? 'inline-block' : 'none';
        });
    }

    renderCartItems() {
        const container = document.getElementById('cart-items-container');
        if (!container) return;

        if (this.items.length === 0) {
            container.innerHTML = '<div class="empty-cart">Your cart is empty.</div>';
            document.getElementById('cart-total-amount').textContent = '₹0';
            return;
        }

        container.innerHTML = this.items.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">₹${item.price}</div>
                    <div class="cart-item-actions">
                        <button onclick="window.cart.updateQuantity('${item.id}', ${item.quantity - 1})">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="window.cart.updateQuantity('${item.id}', ${item.quantity + 1})">+</button>
                    </div>
                </div>
                <button class="cart-item-remove" onclick="window.cart.remove('${item.id}')"><i class="fa-solid fa-trash"></i></button>
            </div>
        `).join('');

        document.getElementById('cart-total-amount').textContent = `₹${this.getTotal()}`;
    }

    openCart() {
        const sidebar = document.getElementById('cart-sidebar');
        const overlay = document.getElementById('cart-overlay');
        if (sidebar && overlay) {
            sidebar.classList.add('active');
            overlay.classList.add('active');
        }
    }

    closeCart() {
        const sidebar = document.getElementById('cart-sidebar');
        const overlay = document.getElementById('cart-overlay');
        if (sidebar && overlay) {
            sidebar.classList.remove('active');
            overlay.classList.remove('active');
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.cart = new ShoppingCart();
    
    // Check if Cart UI exists, if not, create it
    if (!document.getElementById('cart-sidebar')) {
        const cartHTML = `
            <div id="cart-overlay" class="cart-overlay" onclick="window.cart.closeCart()"></div>
            <div id="cart-sidebar" class="cart-sidebar">
                <div class="cart-header">
                    <h2>Your Cart</h2>
                    <button class="close-cart" onclick="window.cart.closeCart()"><i class="fa-solid fa-xmark"></i></button>
                </div>
                <div id="cart-items-container" class="cart-items"></div>
                <div class="cart-footer">
                    <div class="cart-total">
                        <span>Total:</span>
                        <span id="cart-total-amount">₹0</span>
                    </div>
                    <button class="checkout-btn" onclick="window.location.href='A-checkout.html'">Checkout</button>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', cartHTML);
        window.cart.renderCartItems(); // Re-render now that container exists
    }
});
