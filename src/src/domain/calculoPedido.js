function calcularMontoTotal(platos) {
  return platos.reduce((total, { plato, cantidad }) => total + Number(plato.precio) * cantidad, 0);
}

module.exports = { calcularMontoTotal };
