let cart = [];
let discountRate = 0;

// Abrir y cerrar el panel lateral del carrito
function toggleCart() {
    const sidebar = document.getElementById('cart-sidebar');
    sidebar.style.display = (sidebar.style.display === 'flex') ? 'none' : 'flex';
}

// Añadir producto al carrito
function addToCart(productName, price) {
    cart.push({ name: productName, price: price });
    updateCart();
    toggleCart(); // Abre el carrito automáticamente para que el cliente vea su selección
}

// Eliminar producto del carrito
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

// Aplicar código promocional FLORIA15 (del cartel de bienvenida)
function applyCoupon() {
    const input = document.getElementById('coupon-input').value.trim().toUpperCase();
    const feedback = document.getElementById('coupon-feedback');

    if (input === 'FLORIA15') {
        discountRate = 0.15;
        feedback.textContent = '✅ Cupón FLORIA15 aplicado (-15% de bienvenida).';
        feedback.style.color = '#2e7d32';
    } else if (input === 'FLORIA10') {
        discountRate = 0.10;
        feedback.textContent = '✅ Cupón FLORIA10 aplicado (-10% de descuento).';
        feedback.style.color = '#2e7d32';
    } else {
        discountRate = 0;
        feedback.textContent = '❌ Código no válido. Usa FLORIA15 para tu 15% DTO.';
        feedback.style.color = '#d9534f';
    }
    updateCart();
}

// Actualizar cálculos de subtotal, descuento, envío y total
function updateCart() {
    const itemsContainer = document.getElementById('cart-items');
    const countSpan = document.getElementById('cart-count');
    const subtotalSpan = document.getElementById('subtotal-price');
    const discountSpan = document.getElementById('discount-price');
    const shippingSpan = document.getElementById('shipping-price');
    const totalSpan = document.getElementById('total-price');
    const deliveryMethod = document.getElementById('delivery-method').value;

    countSpan.textContent = cart.length;
    itemsContainer.innerHTML = '';

    if (cart.length === 0) {
        itemsContainer.innerHTML = '<p class="empty-msg">Tu cesta está vacía. Elige un diseño floral.</p>';
        subtotalSpan.textContent = '0,00 €';
        discountSpan.textContent = '-0,00 €';
        shippingSpan.textContent = '0,00 €';
        totalSpan.textContent = '0,00 €';
        return;
    }

    let subtotal = 0;
    cart.forEach((item, index) => {
        subtotal += item.price;
        itemsContainer.innerHTML += `
            <div class="cart-item">
                <span>${item.name}</span>
                <span>
                    ${item.price.toFixed(2).replace('.', ',')} €
                    <button class="remove-btn" onclick="removeFromCart(${index})">✕</button>
                </span>
            </div>
        `;
    });

    const discountAmount = subtotal * discountRate;
    const subtotalAfterDiscount = subtotal - discountAmount;

    // Lógica oficial Fase 3: Envío 6,50 € o GRATIS en pedidos >= 50 €
    let shippingCost = 0;
    if (deliveryMethod === 'express') {
        shippingCost = (subtotalAfterDiscount >= 50) ? 0 : 6.50;
    }

    const finalTotal = subtotalAfterDiscount + shippingCost;

    subtotalSpan.textContent = subtotal.toFixed(2).replace('.', ',') + ' €';
    discountSpan.textContent = '-' + discountAmount.toFixed(2).replace('.', ',') + ' €';
    shippingSpan.textContent = (shippingCost === 0 && deliveryMethod === 'express') 
        ? 'GRATIS (0,00 €)' 
        : shippingCost.toFixed(2).replace('.', ',') + ' €';
    totalSpan.textContent = finalTotal.toFixed(2).replace('.', ',') + ' €';
}

// Simular finalización de pedido
function completeOrder() {
    if (cart.length === 0) {
        alert('Por favor, selecciona al menos un producto o servicio antes de confirmar.');
        return;
    }
    alert('🌸 ¡Pedido registrado en FlorIA S.L.!\n\nTu diseño pasará a validación por nuestra Maestra Florista en L\'Olivereta. Recibirás tu etiqueta digital con código QR de cuidados en tu correo.');
    cart = [];
    discountRate = 0;
    document.getElementById('coupon-input').value = '';
    document.getElementById('coupon-feedback').textContent = '';
    updateCart();
    toggleCart();
}
