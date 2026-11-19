const { calcularMontoTotal } = require('../../src/domain/calculoPedido');

test('ciclo 1: un pedido sin platos tiene monto total 0', () => {
  expect(calcularMontoTotal([])).toBe(0);
});
