const API = "https://dummyjson.com/products";

export async function obtenerProductos() {
    const respuesta = await fetch(API);
    const datos = await respuesta.json();
    return datos.products;
}