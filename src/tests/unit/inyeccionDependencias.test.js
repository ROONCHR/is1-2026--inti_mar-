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