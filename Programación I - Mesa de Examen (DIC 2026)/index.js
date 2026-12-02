import { Producto } from './clases/producto.js';

const producto = Producto.crear("Notebook", 1500, 10)

const NombreProducto = document.getElementById("NombreProducto")
const stockProducto = document.getElementById("stockProducto")
const Inputcantidad = document.getElementById("cantidad")
const btncomprar = document.getElementById("btncomprar")
const inputprecio = document.getElementById("Precio")

function mostrarproducto() {
    NombreProducto.textContent = producto.nombre;
    stockProducto.textContent = producto.stock;
    inputprecio.textContent = producto.precio;
}

mostrarproducto()

btncomprar.addEventListener("click", () => {
    const cantidad = parseInt(Inputcantidad.value, 10);
    if (isNaN(cantidad) || cantidad <= 0) {
        alert("ingrese un numero mayor a 0")
        return
    }

    if (producto.vender(cantidad)) {
        alert("Compra Existosa")
        mostrarproducto()
    } else {
        alert("Stock insuficiente")
    }

});

console.log(mostrarproducto)
