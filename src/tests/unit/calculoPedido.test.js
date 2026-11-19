const { calcularMontoTotal } = require('../../src/domain/calculoPedido');

test('ciclo 1: un pedido sin platos tiene monto total 0', () => {
  expect(calcularMontoTotal([])).toBe(0);
});

test('ciclo 2: suma precio por cantidad de cada plato', () => {
  const platos = [
    { plato: { precio: '32.50' }, cantidad: 2 },
    { plato: { precio: '30.00' }, cantidad: 1 },
  ];
  expect(calcularMontoTotal(platos)).toBe(95);
});

test('ciclo 3: redondea el total a céntimos', () => {
  const platos = [{ plato: { precio: '0.10' }, cantidad: 3 }];
  expect(calcularMontoTotal(platos)).toBe(0.3);
});
