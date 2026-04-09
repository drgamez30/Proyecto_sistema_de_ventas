const API = "https://dummyjson.com/products";

let productos = [];
let inventario = JSON.parse(localStorage.getItem("inventario")) || [];

async function listarProductos() {
    const respuesta = await fetch(API);
    const datos = await respuesta.json();
    productos = datos.products;
    mostrarProductos(productos);
}

function mostrarProductos(lista) {
    let resultado = "";

    lista.forEach(producto => {
        resultado += `
        <div class="card">
            <div>
                <h3>${producto.title}</h3>
                <p><strong>Precio:</strong> $${producto.price}</p>
                <p><strong>Categoría:</strong> ${producto.category}</p>
            </div>

            <div>
                <div class="cantidad-control">
                    <button onclick="cambiarCantidad(${producto.id}, -1)">-</button>
                    <input type="number" id="cantidad-${producto.id}" value="1" min="1">
                    <button onclick="cambiarCantidad(${producto.id}, 1)">+</button>
                </div>

                <button onclick="agregarInventarioCantidad(${producto.id}, ${producto.price}, '${producto.title}')">
                    Agregar al Inventario
                </button>
            </div>
        </div>
        `;
    });

    document.getElementById("resultado").innerHTML = resultado;
}

function cambiarCantidad(id, cambio) {
    const input = document.getElementById(`cantidad-${id}`);
    let valor = parseInt(input.value) || 1;

    valor += cambio;

    if (valor < 1) valor = 1;

    input.value = valor;
}

function agregarInventarioCantidad(id, precio, titulo) {

    const cantidad = parseInt(document.getElementById(`cantidad-${id}`).value) || 1;

    const existe = inventario.find(p => p.id === id);

    if (existe) {
        existe.stock += cantidad;
    } else {
        inventario.push({
            id,
            titulo,
            precio,
            stock: cantidad
        });
    }

    localStorage.setItem("inventario", JSON.stringify(inventario));
    mostrarInventario();
}

function agregarInventario(id, precio, titulo) {

    const existe = inventario.find(p => p.id === id);

    if (existe) {
        existe.stock++;
    } else {
        inventario.push({
            id,
            titulo,
            precio,
            stock: 1
        });
    }

    localStorage.setItem("inventario", JSON.stringify(inventario));
    mostrarInventario();
}

function mostrarInventario() {
    let html = "";

    inventario.forEach(p => {
        html += `<li>${p.titulo} - Stock: ${p.stock}</li>`;
    });

    document.getElementById("inventarioLista").innerHTML = html;
}

function buscarProductos() {
    const texto = document.getElementById("buscar").value.toLowerCase();

    const filtrados = productos.filter(p =>
        p.title.toLowerCase().includes(texto)
    );

    mostrarProductos(filtrados);
}

function ordenarProductos() {
    const tipo = document.getElementById("ordenar").value;
    let ordenados = [...productos];

    if (tipo === "asc") {
        ordenados.sort((a, b) => a.price - b.price);
    } else if (tipo === "desc") {
        ordenados.sort((a, b) => b.price - a.price);
    }

    mostrarProductos(ordenados);
}

window.onload = () => {
    mostrarInventario();
};