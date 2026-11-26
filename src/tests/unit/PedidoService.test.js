jest.mock('../../src/repositories/PedidoRepository', () => ({
  registrarPedidoTransaccional: jest.fn(),
}));
const pedidoRepository = require('../../src/repositories/PedidoRepository');
const pedidoService = require('../../src/services/PedidoService');

// Preparación compartida: cada prueba arma su propio pedido desde cero
function pedidoValido(cambios = {}) {
  return {
    canal_origen: 'PRESENCIAL_MESA',
    numero_mesa: 4,
    metodo_pago: 'EFECTIVO',
    items: [{ plato_id: 12, cantidad: 2 }],
    ...cambios,
  };
}

beforeEach(() => {
  pedidoRepository.registrarPedidoTransaccional.mockReset();
  pedidoRepository.registrarPedidoTransaccional.mockResolvedValue({
    id: 1, canal_origen: 'PRESENCIAL_MESA', numero_mesa: 4,
    cliente_telefono: null, direccion_entrega: null, metodo_pago: 'EFECTIVO',
    estado: 'RECIBIDO_COCINA', monto_total: '65.00', creado_en: '2026-11-18T10:00:00Z',
  });
});

describe('PedidoService: comportamiento actual (caracterización)', () => {
  test('acepta un pedido válido en mesa', async () => {
    const res = await pedidoService.registrarPedido(pedidoValido());
    expect(res.estado).toBe('RECIBIDO_COCINA');
  });
  test('rechaza VIRTUAL_DELIVERY sin dirección', async () => {
    await expect(pedidoService.registrarPedido(pedidoValido({
      canal_origen: 'VIRTUAL_DELIVERY', numero_mesa: undefined, cliente_telefono: '952123456',
    }))).rejects.toMatchObject({ statusCode: 400, codigo: 'DIRECCION_REQUERIDA' });
  });
  test('rechaza VIRTUAL_RECOJO sin teléfono', async () => {
    await expect(pedidoService.registrarPedido(pedidoValido({
      canal_origen: 'VIRTUAL_RECOJO', numero_mesa: undefined,
    }))).rejects.toMatchObject({ statusCode: 400, codigo: 'TELEFONO_REQUERIDO' });
  });
  test('rechaza un canal de origen que no existe', async () => {
    await expect(pedidoService.registrarPedido(pedidoValido({ canal_origen: 'TELEPATIA' })))
      .rejects.toMatchObject({ statusCode: 400, codigo: 'CANAL_ORIGEN_INVALIDO' });
  });
  test('rechaza un método de pago que no existe', async () => {
    await expect(pedidoService.registrarPedido(pedidoValido({ metodo_pago: 'TARJETA' })))
      .rejects.toMatchObject({ statusCode: 400, codigo: 'METODO_PAGO_INVALIDO' });
  });
  test('rechaza un pedido sin ítems', async () => {
    await expect(pedidoService.registrarPedido(pedidoValido({ items: [] })))
      .rejects.toMatchObject({ statusCode: 400, codigo: 'ITEMS_INVALIDOS' });
  });
  test('rechaza un cuerpo que no es un objeto', async () => {
    await expect(pedidoService.registrarPedido(null))
      .rejects.toMatchObject({ statusCode: 400, codigo: 'CUERPO_INVALIDO' });
  });
  test('traduce plato no encontrado a 400', async () => {
    pedidoRepository.registrarPedidoTransaccional.mockRejectedValueOnce(
      Object.assign(new Error('El plato con id 99 no existe.'), { codigo: 'PLATO_NO_ENCONTRADO' }));
    await expect(pedidoService.registrarPedido(pedidoValido()))
      .rejects.toMatchObject({ statusCode: 400, codigo: 'PLATO_NO_ENCONTRADO' });
  });
});

describe('PedidoService: ciclos TDD', () => {
  test('ciclo 1: rechaza numero_mesa negativo', async () => {
    await expect(pedidoService.registrarPedido(pedidoValido({ numero_mesa: -3 })))
      .rejects.toMatchObject({ statusCode: 400, codigo: 'NUMERO_MESA_INVALIDO' });
  });

  test('ciclo 2: rechaza numero_mesa con decimales', async () => {
    await expect(pedidoService.registrarPedido(pedidoValido({ numero_mesa: 2.5 })))
      .rejects.toMatchObject({ statusCode: 400, codigo: 'NUMERO_MESA_INVALIDO' });
  });
  test('ciclo 3: rechaza cantidad con decimales', async () => {
    await expect(pedidoService.registrarPedido(pedidoValido({ items: [{ plato_id: 12, cantidad: 1.5 }] })))
      .rejects.toMatchObject({ statusCode: 400, codigo: 'ITEM_INVALIDO' });
  });

  test('ciclo 4: rechaza plato_id enviado como texto', async () => {
    await expect(pedidoService.registrarPedido(pedidoValido({ items: [{ plato_id: '12', cantidad: 1 }] })))
      .rejects.toMatchObject({ statusCode: 400, codigo: 'ITEM_INVALIDO' });
  });
});

describe('PedidoService: error inesperado del repositorio (error escondido)', () => {
  test('ciclo 5: envuelve el error con la operación y el canal, y conserva la causa', async () => {
    const causa = Object.assign(new Error('connect ECONNREFUSED 127.0.0.1:3306'), { code: 'ECONNREFUSED' });
    pedidoRepository.registrarPedidoTransaccional.mockRejectedValueOnce(causa);

    const fallo = pedidoService.registrarPedido(pedidoValido());

    await expect(fallo).rejects.toMatchObject({
      codigo: 'ERROR_REGISTRANDO_PEDIDO',
      message: expect.stringMatching(/registrarPedido.*PRESENCIAL_MESA.*1 ítem/),
      cause: causa,
    });
  });
});