export class Producto {

    #stock
    #precio

    constructor(nombre, precio, stock) {
        this.nombre = nombre;
        this.precio = precio
        this.#stock = stock
    }

    static crear(nombre, precio, stock) {
        return new Producto(nombre, precio, stock);
    }

    set precio(nuevoPrecio) {
        if (nuevoPrecio > 0) {
            this.#precio = nuevoPrecio
        } else {
            console.error("El numero del precio debe ser mayor a 0")
        }
    }

    get precio() {
        return this.#precio
    }

    get stock() {
        return this.#stock
    }

    vender(cantidad) {
        if (!cantidad > 0) {
            return false
        }

        if (this.#stock >= cantidad) {
            this.#stock -= cantidad
            return true;
        }

        return false;
    }

}