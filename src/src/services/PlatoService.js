const AppError = require('../domain/AppError');
const { validarActualizacionStock } = require('../domain/reglasStock');
/**
 * PlatoService: consulta y actualización de platos (contrato OpenAPI, /platos/{id}).
 * Recibe el repositorio por el constructor para poder probarse sin MySQL.
 */
class PlatoService {
  constructor(platoRepository) {
    this.platoRepository = platoRepository;
  }

    async obtenerPlato(id) {
    if (!Number.isInteger(id) || id < 1) {
      throw new AppError(400, 'ID_INVALIDO', 'El id del plato debe ser un entero mayor o igual a 1.');
    }
    const fila = await this.platoRepository.buscarPorId(id);
    if (!fila) {
      throw new AppError(404, 'PLATO_NO_ENCONTRADO', `El plato con id ${id} no existe.`);
    }
    return { ...fila, precio: Number(fila.precio) };
  }

  async actualizarStock(id, datos) {
    if (!Number.isInteger(id) || id < 1) {
      throw new AppError(
        400,
        'ID_INVALIDO',
        'El id del plato debe ser un entero mayor o igual a 1.'
      );
    }

    validarActualizacionStock(datos);

    const plato = await this.platoRepository.buscarPorId(id);

    if (!plato) {
      throw new AppError(
        404,
        'PLATO_NO_ENCONTRADO',
        `El plato con id ${id} no existe.`
      );
    }

    return this.platoRepository.actualizarStock(
      id,
      datos.nueva_cantidad,
      datos.estado
    );
  }
}

module.exports = PlatoService;