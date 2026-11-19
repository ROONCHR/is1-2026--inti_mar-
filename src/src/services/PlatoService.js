/**
 * PlatoService: consulta y actualización de platos (contrato OpenAPI, /platos/{id}).
 * Recibe el repositorio por el constructor para poder probarse sin MySQL.
 */
class PlatoService {
  constructor(platoRepository) {
    this.platoRepository = platoRepository;
  }

  async obtenerPlato(id) {
    const fila = await this.platoRepository.buscarPorId(id);
    return { ...fila, precio: Number(fila.precio) };
  }
}

module.exports = PlatoService;