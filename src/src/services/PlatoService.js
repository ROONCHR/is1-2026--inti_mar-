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
    const fila = await this._buscarPlato(id);
    return { ...fila, precio: Number(fila.precio) };
  }

  async actualizarStock(id, datos) {
    if (!Number.isInteger(id) || id < 1) {
      throw new AppError(400, 'ID_INVALIDO', 'El id del plato debe ser un entero mayor o igual a 1.');
    }

    validarActualizacionStock(datos);

    await this._buscarPlato(id);

    try {
      const fila = await this.platoRepository.actualizarStock(
        id,
        datos.nueva_cantidad,
        datos.estado
      );
      return { ...fila, precio: Number(fila.precio) };
    } catch (err) {
      throw this._traducirNoEncontrado(err);
    }
  }

  /**
   * Busca el plato y traduce "no existe" del repositorio a un 404 del contrato.
   * Los errores inesperados (BD) pasan sin cambios: el controller responde 500.
   */
  async _buscarPlato(id) {
    try {
      return await this.platoRepository.buscarPorId(id);
    } catch (err) {
      throw this._traducirNoEncontrado(err);
    }
  }

  _traducirNoEncontrado(err) {
    if (err.codigo === 'PLATO_NO_ENCONTRADO') {
      return new AppError(404, 'PLATO_NO_ENCONTRADO', err.message);
    }
    return err;
  }
}

module.exports = PlatoService;