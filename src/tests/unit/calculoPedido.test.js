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

test('ciclo 4: un precio que no es número lanza PRECIO_INVALIDO con el id del plato, en vez de dar NaN', () => {
  const platos = [{ plato: { id: 12, precio: 'abc' }, cantidad: 1 }];
  expect(() => calcularMontoTotal(platos)).toThrow(expect.objectContaining({
    codigo: 'PRECIO_INVALIDO',
    message: expect.stringContaining('12'),
  }));
});
