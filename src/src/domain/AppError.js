/**
 * Error de aplicación que transporta un statusCode HTTP y el cuerpo
 * ErrorResponse definido en el contrato OpenAPI (components.schemas.ErrorResponse).
 */
class AppError extends Error {
  constructor(statusCode, codigo, mensaje) {
    super(mensaje);
    this.statusCode = statusCode;
    this.codigo = codigo;
    this.mensaje = mensaje;
  }

  toErrorResponse() {
    return {
      codigo: this.codigo,
      mensaje: this.mensaje,
      timestamp: new Date().toISOString()
    };
  }
}

module.exports = AppError;
