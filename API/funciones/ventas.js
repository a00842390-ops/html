const { validarArrayNoVacio, esFechaValida } = require('./validarDatos');

function procesarVenta(productos) {
    for (const producto of productos) {
        if (producto.precio <= 0) {
            return { error: `Precio inválido en ${producto.nombre}` };
        }
        if (producto.cantidad <= 0) {
            return { error: `Cantidad inválida en ${producto.nombre}` };
        }
    }

    const subtotal = productos.reduce((acc, producto) => {
        return acc + (producto.precio * producto.cantidad);
    }, 0);

    const iva = Math.round(subtotal * 0.16);
    const total = subtotal + iva;

    const cantidadProductos = productos.reduce((acc, producto) => {
        return acc + producto.cantidad;
    }, 0);

    return {
        subtotal,
        iva,
        total,
        cantidadProductos
    };
};

module.exports = { procesarVenta };
