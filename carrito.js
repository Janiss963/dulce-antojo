// Función para agregar productos
function agregar(nombre, precio) {
    let carrito = JSON.parse(localStorage.getItem("cart")) || [];
    carrito.push({ id: Date.now(), nombre, precio });
    localStorage.setItem("cart", JSON.stringify(carrito));
    mostrar();
    // Abre el carrito automáticamente
    document.getElementById("panelCarrito").classList.add("active");
}

// Función para mostrar los productos en el panel
function mostrar() {
    let carrito = JSON.parse(localStorage.getItem("cart")) || [];
    let lista = document.getElementById("carritoLista");
    let totalHTML = document.getElementById("total");
    let contadorHTML = document.getElementById("contador");
    let total = 0;

    lista.innerHTML = carrito.map(item => {
        total += item.precio;
        return `
            <div class="d-flex justify-content-between align-items-center mb-4 border-bottom pb-3">
                <div>
                    <span class="d-block fw-600 small">${item.nombre}</span>
                    <span class="text-muted small">$${item.precio}.00</span>
                </div>
                <button onclick="eliminar(${item.id})" class="btn btn-sm btn-outline-danger border-0">
                    <i class="bi bi-trash3"></i>
                </button>
            </div>`;
    }).join('') || '<div class="text-center py-5"><i class="bi bi-bag-x fs-1 text-muted"></i><p class="text-muted mt-2">Tu carrito está vacío</p></div>';

    totalHTML.innerText = "$" + total + ".00";
    contadorHTML.innerText = carrito.length;
}

// Función para eliminar un producto
function eliminar(id) {
    let carrito = JSON.parse(localStorage.getItem("cart"));
    let nuevoCarrito = carrito.filter(item => item.id !== id);
    localStorage.setItem("cart", JSON.stringify(nuevoCarrito));
    mostrar();
}

// Vaciar carrito
function vaciar() {
    if (confirm("¿Quieres limpiar tu bolsa de compras?")) {
        localStorage.removeItem("cart");
        mostrar();
    }
}

// Confirmar compra
function comprar() {
    let carrito = JSON.parse(localStorage.getItem("cart")) || [];
    if (carrito.length > 0) {
        alert("✨ ¡PEDIDO RECIBIDO! ✨\nGracias por elegir Dachoco. Pronto nos contactaremos contigo.");
        localStorage.removeItem("cart");
        mostrar();
        toggleCarrito();
    } else {
        alert("Tu carrito está vacío.");
    }
}

// Abrir/Cerrar carrito
function toggleCarrito() {
    document.getElementById("panelCarrito").classList.toggle("active");
}

// Cargar al iniciar
document.addEventListener("DOMContentLoaded", mostrar);