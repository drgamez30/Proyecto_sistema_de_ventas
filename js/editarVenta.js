const id = localStorage.getItem("facturaEditar");

let ventas = JSON.parse(localStorage.getItem("ventas")) || [];
let inventario = JSON.parse(localStorage.getItem("inventario")) || [];

const venta = ventas.find(v => v.id == id);

/* 🔥 DEVOLVER STOCK ORIGINAL */
venta.productos.forEach(item => {
    const producto = inventario.find(p => p.id === item.id);
    if (producto) {
        producto.stock += item.cantidad;
    }
});

/* ================= UI FACTURA ================= */

let html = `
<div class="factura-editar">

    <h2>#${venta.id}</h2>
    <p>${venta.fecha}</p>

    <table>
        <thead>
            <tr>
                <th>Producto</th>
                <th>Cantidad</th>
                <th>Disponible</th>
                <th>Subtotal</th>
            </tr>
        </thead>
        <tbody>
`;

venta.productos.forEach((p, index) => {

    const productoInventario = inventario.find(prod => prod.id === p.id);

    html += `
    <tr>
        <td>${p.titulo}</td>

        <td>
            <input type="number" 
                value="${p.cantidad}" 
                min="0"
                max="${productoInventario.stock}"
                onchange="actualizarCantidad(${index}, this)">
        </td>

        <td>${productoInventario.stock}</td>

        <td id="sub-${index}">
            $${p.precio * p.cantidad}
        </td>
    </tr>
    `;
});

html += `
        </tbody>
    </table>

    <h3>Total: $<span id="total">${venta.total}</span></h3>

    <button class="btn-confirmar" onclick="guardarCambios()">
        Guardar Cambios
    </button>

</div>
`;

document.getElementById("editar").innerHTML = html;

/* ================= VALIDACIÓN ================= */

function actualizarCantidad(index, input) {

    let cantidad = parseInt(input.value) || 0;

    const productoInventario = inventario.find(p => p.id === venta.productos[index].id);

    if (cantidad > productoInventario.stock) {
        alert("No hay suficiente stock disponible");
        cantidad = productoInventario.stock; /* 🔥 CORRIGE AUTOMÁTICAMENTE */
        input.value = cantidad;
    }

    if (cantidad < 0) {
        cantidad = 0;
        input.value = 0;
    }

    venta.productos[index].cantidad = cantidad;

    /* actualizar subtotal */
    let subtotal = venta.productos[index].precio * cantidad;
    document.getElementById(`sub-${index}`).innerText = "$" + subtotal;

    recalcularTotal();
}

/* ================= TOTAL ================= */

function recalcularTotal() {
    let total = venta.productos.reduce((acc, p) => acc + (p.precio * p.cantidad), 0);
    venta.total = total;
    document.getElementById("total").innerText = total;
}

/* ================= GUARDAR ================= */

function guardarCambios() {

    for (let item of venta.productos) {

        const producto = inventario.find(p => p.id === item.id);

        if (item.cantidad > producto.stock) {
            alert("Stock insuficiente para " + item.titulo);
            return;
        }
    }

    venta.productos.forEach(item => {
        const producto = inventario.find(p => p.id === item.id);
        if (producto) {
            producto.stock -= item.cantidad;
        }
    });

    localStorage.setItem("inventario", JSON.stringify(inventario));
    localStorage.setItem("ventas", JSON.stringify(ventas));

    alert("Factura actualizada correctamente");

    window.location.href = "ventas.html";
}