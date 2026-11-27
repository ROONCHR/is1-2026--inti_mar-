const { PedidoService } = require('../../src/services/PedidoService');

const FILA_GUARDADA = {
  id: 7, canal_origen: 'PRESENCIAL_LLEVAR', numero_mesa: null, cliente_telefono: null,
  direccion_entrega: null, metodo_pago: 'EFECTIVO', estado: 'RECIBIDO_COCINA',
  monto_total: '32.50', creado_en: '2026-11-18T10:00:00Z',
};

const PEDIDO = { canal_origen: 'PRESENCIAL_LLEVAR', metodo_pago: 'EFECTIVO', items: [{ plato_id: 12, cantidad: 1 }] };

describe('PedidoService con repositorio inyectado', () => {
  test('ciclo 1: usa el repositorio que recibe en el constructor', async () => {
    const repositorioFalso = { registrarPedidoTransaccional: jest.fn().mockResolvedValue(FILA_GUARDADA) };
    const servicio = new PedidoService(repositorioFalso);
    const respuesta = await servicio.registrarPedido(PEDIDO);
    expect(repositorioFalso.registrarPedidoTransaccional).toHaveBeenCalledTimes(1);
    expect(respuesta.pedido_id).toBe(7);
  });
});

const { PedidoRepository } = require('../../src/repositories/PedidoRepository');

// Pool simulado: responde a cada consulta SQL sin MySQL real
function poolFalso(stockPorPlato) {
  const conexion = {
    beginTransaction: jest.fn(), commit: jest.fn(), rollback: jest.fn(), release: jest.fn(),
    query: jest.fn(async (sql, params) => {
      if (sql.startsWith('SELECT * FROM platos')) {
        const id = params[0];
        return [[{ id, nombre: `Plato ${id}`, precio: '30.00', estado_stock: 'DISPONIBLE', cantidad_disponible: stockPorPlato[id] }]];
      }
      if (sql.includes('INSERT INTO pedidos')) return [{ insertId: 7 }];
      if (sql.startsWith('SELECT * FROM pedidos')) return [[FILA_GUARDADA]];
      return [{}];
    }),
  };
  return { conexion, getConnection: jest.fn().mockResolvedValue(conexion) };
}

describe('PedidoRepository con pool inyectado', () => {
  test('ciclo 2: registra el pedido con el pool que recibe y confirma la transacción', async () => {
    const pool = poolFalso({ 15: 5 });
    const repositorio = new PedidoRepository(pool);
    const fila = await repositorio.registrarPedidoTransaccional(
      { canalOrigen: 'PRESENCIAL_LLEVAR', metodoPago: 'EFECTIVO' }, [{ plato_id: 15, cantidad: 2 }]);
    expect(fila.id).toBe(7);
    expect(pool.conexion.commit).toHaveBeenCalled();
    const insertPedido = pool.conexion.query.mock.calls.find(([sql]) => sql.includes('INSERT INTO pedidos'));
    expect(insertPedido[1]).toContain(60);
  });
});

describe('PedidoRepository: stock de un plato repetido', () => {
  test('ciclo 3: suma las cantidades del mismo plato al verificar el stock', async () => {
    const pool = poolFalso({ 15: 5 });
    const repositorio = new PedidoRepository(pool);
    const items = [{ plato_id: 15, cantidad: 3 }, { plato_id: 15, cantidad: 3 }];
    await expect(repositorio.registrarPedidoTransaccional(
      { canalOrigen: 'PRESENCIAL_LLEVAR', metodoPago: 'EFECTIVO' }, items))
      .rejects.toMatchObject({ codigo: 'PLATO_AGOTADO' });
    expect(pool.conexion.rollback).toHaveBeenCalled();
  });
});

describe('PedidoRepository: detalle de un plato repetido', () => {
  test('ciclo 4: guarda una fila por cada ítem pedido aunque el plato se repita', async () => {
    const pool = poolFalso({ 15: 10 });
    const repositorio = new PedidoRepository(pool);
    const items = [{ plato_id: 15, cantidad: 3 }, { plato_id: 15, cantidad: 3 }];
    await repositorio.registrarPedidoTransaccional(
      { canalOrigen: 'PRESENCIAL_LLEVAR', metodoPago: 'EFECTIVO' }, items);
    const insertsDeItems = pool.conexion.query.mock.calls
      .filter(([sql]) => sql.includes('INSERT INTO pedido_items'));
    expect(insertsDeItems).toHaveLength(2);
  });
});

describe('PedidoRepository: el rollback también falla (error escondido)', () => {
  test('ciclo 5: si el rollback falla, el error que sube es el original y lleva el del rollback adjunto', async () => {
    const errorOriginal = new Error('Deadlock found when trying to get lock');
    const errorRollback = new Error('Connection lost: The server closed the connection.');
    const conexion = {
      beginTransaction: jest.fn(), commit: jest.fn(), release: jest.fn(),
      query: jest.fn().mockRejectedValue(errorOriginal),
      rollback: jest.fn().mockRejectedValue(errorRollback),
    };
    const repositorio = new PedidoRepository({ getConnection: jest.fn().mockResolvedValue(conexion) });

    const fallo = repositorio.registrarPedidoTransaccional(
      { canalOrigen: 'PRESENCIAL_LLEVAR', metodoPago: 'EFECTIVO' }, [{ plato_id: 15, cantidad: 1 }]);

    await expect(fallo).rejects.toBe(errorOriginal);
    expect(errorOriginal.errorDeRollback).toBe(errorRollback);
    expect(conexion.release).toHaveBeenCalled();
  });
});

