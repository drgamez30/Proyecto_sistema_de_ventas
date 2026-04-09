let inventario = JSON.parse(localStorage.getItem("inventario")) || [];
let carrito = [];

window.onload = () => {
    mostrarProductos();
};

/* ================= MOSTRAR PRODUCTOS ================= */

function mostrarProductos() {
    let html = "";

    if (inventario.length === 0) {
        html = `<p class="mensaje-vacio">No hay productos en el inventario</p>`;
    } else {

        inventario.forEach(p => {

            let estadoStock = p.stock > 0
                ? `<span class="stock-ok">Disponible: ${p.stock}</span>`
                : `<span class="sin-stock">No disponible</span>`;

            html += `
            <div class="card-caja">
                <div>
                    <h3>${p.titulo}</h3>
                    <p>Precio: $${p.precio}</p>
                    ${estadoStock}
                </div>

                <div class="acciones">
                    <button onclick="sumarUnidad(${p.id})"
                        ${p.stock <= 0 ? "disabled" : ""}>
                        +
                    </button>

                    <button onclick="restarUnidad(${p.id})">
                        -
                    </button>
                </div>
            </div>
            `;
        });
    }

    document.getElementById("productos").innerHTML = html;
}

/* ================= SUMAR ================= */

function sumarUnidad(id) {
    const producto = inventario.find(p => p.id === id);

    if (!producto || producto.stock <= 0) {
        alert("No hay stock disponible");
        return;
    }

    const existe = carrito.find(p => p.id === id);

    if (existe) {
        if (existe.cantidad < producto.stock) {
            existe.cantidad++;
        } else {
            alert("Stock máximo alcanzado");
            return;
        }
    } else {
        carrito.push({
            id: producto.id,
            titulo: producto.titulo,
            precio: producto.precio,
            cantidad: 1
        });
    }

    actualizarCarrito();
}

/* ================= RESTAR ================= */

function restarUnidad(id) {
    const existe = carrito.find(p => p.id === id);

    if (!existe) {
        alert("No hay unidades en el carrito");
        return;
    }

    existe.cantidad--;

    if (existe.cantidad <= 0) {
        carrito = carrito.filter(p => p.id !== id);
    }

    actualizarCarrito();
}

/* ================= CARRITO ================= */

function actualizarCarrito() {
    let html = "";
    let total = 0;

    carrito.forEach(item => {
        const subtotal = item.precio * item.cantidad;
        total += subtotal;

        html += `
        <li>
            <span>${item.titulo} x${item.cantidad}</span>
            <span>$${subtotal}</span>
            <button class="btn-eliminar" onclick="eliminarDelCarrito(${item.id})">X</button>
        </li>
        `;
    });

    document.getElementById("carrito").innerHTML = html;
    document.getElementById("total").innerText = "Total: $" + total;
}

/* ================= ELIMINAR DEL CARRITO ================= */

function eliminarDelCarrito(id) {
    carrito = carrito.filter(p => p.id !== id);
    actualizarCarrito();
}

/* ================= CONFIRMAR VENTA ================= */

function confirmarVenta() {

    if (carrito.length === 0) {
        alert("No hay productos en el carrito");
        return;
    }

    let ventas = JSON.parse(localStorage.getItem("ventas")) || [];

    /* 🔥 GENERAR FACTURA AQUÍ (CORRECTO) */
    let contador = JSON.parse(localStorage.getItem("contadorVentas")) || 0;
    contador++;

    localStorage.setItem("contadorVentas", contador);

    let numeroFactura = "FAC" + String(contador).padStart(4, "0");

    /* 🔥 DESCONTAR STOCK */
    carrito.forEach(item => {
        const producto = inventario.find(p => p.id === item.id);

        if (producto && producto.stock >= item.cantidad) {
            producto.stock -= item.cantidad;
        }
    });

    localStorage.setItem("inventario", JSON.stringify(inventario));

    /* 🔥 GUARDAR VENTA */
    ventas.push({
        id: numeroFactura,
        fecha: new Date().toLocaleString(),
        productos: carrito,
        total: carrito.reduce((acc, p) => acc + (p.precio * p.cantidad), 0)
    });

    localStorage.setItem("ventas", JSON.stringify(ventas));

    /* LIMPIAR */
    carrito = [];
    actualizarCarrito();
    mostrarProductos();

    alert("Venta registrada correctamente");
}