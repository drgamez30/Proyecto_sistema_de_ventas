window.onload = () => {
    cargarVentas();
};

function cargarVentas() {
    const ventas = JSON.parse(localStorage.getItem("ventas")) || [];

    let html = "";

    ventas.forEach(v => {

        html += `
        <div class="factura">
            
            <div class="factura-info" onclick="verFactura('${v.id}')">
                <strong>#${v.id}</strong>
                <span>${v.fecha}</span>
                <span>Total: $${v.total}</span>
            </div>

            <div class="factura-acciones">
                <button class="btn-editar" onclick="editarFactura('${v.id}')">✏️</button>
                <button class="btn-eliminar" onclick="eliminarFactura('${v.id}')">X</button>
            </div>

        </div>
        `;
    });

    document.getElementById("ventas").innerHTML = html;
}

/* VER DETALLE */
function verFactura(id) {
    const ventas = JSON.parse(localStorage.getItem("ventas")) || [];
    const venta = ventas.find(v => v.id == id);

    let detalle = `
        <h2>#${venta.id}</h2>
        <p>${venta.fecha}</p>
        <ul>
    `;

    venta.productos.forEach(p => {
        detalle += `<li>${p.titulo} x${p.cantidad} - $${p.precio * p.cantidad}</li>`;
    });

    detalle += `
        </ul>
        <h3>Total: $${venta.total}</h3>
    `;

    document.getElementById("detalleFactura").innerHTML = detalle;
    document.getElementById("modalFactura").style.display = "block";
}

function cerrarModal() {
    document.getElementById("modalFactura").style.display = "none";
}

/* ELIMINAR */
function eliminarFactura(id) {
    let ventas = JSON.parse(localStorage.getItem("ventas")) || [];

    ventas = ventas.filter(v => v.id != id);

    localStorage.setItem("ventas", JSON.stringify(ventas));

    cargarVentas();
}

/* EDITAR */
function editarFactura(id) {
    localStorage.setItem("facturaEditar", id);
    window.location.href = "editar-venta.html";
}