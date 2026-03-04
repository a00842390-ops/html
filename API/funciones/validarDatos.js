function esFechaValida(fecha) {
    if (!fecha) return false;

    const date = new Date(fecha);
    if (isNaN(date.getTime())) return false;

    return true;
};

function validarArrayNoVacio(arr) {
    return Array.isArray(arr) && arr.length > 0;
};

module.exports = { validarArrayNoVacio, esFechaValida };