const CENTIMOS_POR_SOL = 100;
function crearErrorDePrecio(plato) {
  const error = new Error(`El plato con id ${plato.id} tiene un precio que no es un número.`);
  error.codigo = 'PRECIO_INVALIDO';
  return error;
}
function precioComoNumero(plato) {
  const precio = Number(plato.precio);
  if (!Number.isFinite(precio)) {
    throw crearErrorDePrecio(plato);
  }
  return precio;
}
function calcularMontoTotal(platos) {
  const total = platos.reduce((suma, { plato, cantidad }) => suma + precioComoNumero(plato) * cantidad, 0);
  return Math.round(total * CENTIMOS_POR_SOL) / CENTIMOS_POR_SOL;
}
module.exports = { calcularMontoTotal };
