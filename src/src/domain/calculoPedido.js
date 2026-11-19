const CENTIMOS_POR_SOL = 100;

function calcularMontoTotal(platos) {
  const total = platos.reduce((suma, { plato, cantidad }) => suma + Number(plato.precio) * cantidad, 0);
  return Math.round(total * CENTIMOS_POR_SOL) / CENTIMOS_POR_SOL;
}

module.exports = { calcularMontoTotal };
