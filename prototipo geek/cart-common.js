// Funciones compartidas del carrito

// Obtener items del carrito
function getCartItems() {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
}

// Guardar items del carrito
function saveCartItems(items) {
    localStorage.setItem('cart', JSON.stringify(items));
}

// Obtener cantidad de items en el carrito
function getCartCount() {
    const items = getCartItems();
    return items.length;
}

// Actualizar el contador del carrito en la navegación
function updateCartCount() {
    const cartButtons = document.querySelectorAll('.nav-button[onclick*="carrito"]');
    const count = getCartCount();
    
    cartButtons.forEach(button => {
        if (count > 0) {
            button.textContent = `🛒 Carrito (${count})`;
        } else {
            button.textContent = '🛒 Carrito';
        }
    });
}

// Actualizar contador cuando se carga la página
document.addEventListener('DOMContentLoaded', updateCartCount);
