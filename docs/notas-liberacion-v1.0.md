# Notas de la liberación v1.0 (Producto 2)

- Etiqueta: `producto-2`, sobre el commit `ec77622a22611add1e1b06c1c020d15debeb1eff`.
- Imagen: `ghcr.io/roonchr/intimar-api:ec77622a22611add1e1b06c1c020d15debeb1eff`
  (digest `sha256:76a89c76b87dd42fd656af8fa5ad27ffecf8531cd9c23cbf8c9f720cc9f3e676`).
- Contrato: `docs/contratos/openapi 3.2.0.txt`, `info.version` 1.3.0.

## Nuevas capacidades

- `POST /api/pedidos` registra pedidos presenciales (`PRESENCIAL_MESA`,
  `PRESENCIAL_LLEVAR`) y virtuales (`VIRTUAL_DELIVERY`, `VIRTUAL_RECOJO`),
  descuenta el stock en una transacción y marca el plato como `AGOTADO`
  cuando llega a cero. Responde 400 con `ErrorResponse` ante datos
  inválidos y 409 (`PLATO_AGOTADO`) si el plato está agotado o la cantidad
  supera el stock.
- `GET /api/platos/{id}` consulta un plato: 400 si el id no es válido y
  404 si no existe.
- `PUT /api/platos/{id}` actualiza el stock y su estado; rechaza la
  cantidad 0 con estado `DISPONIBLE` (`ESTADO_INCOHERENTE`).
- Un cuerpo que no es JSON válido responde 400 con `ErrorResponse`
  (`JSON_MALFORMADO`).
- Las tres operaciones tienen pruebas de contrato (`src/tests/contrato`) y
  el contrato se valida con Redocly CLI 2.86.0 en cada ejecución del flujo.
- Configuración por variables de entorno, registro de eventos en la salida
  estándar y apagado elegante (Semana 14).
- Pipeline: cada push a `main` prueba, publica la imagen con la etiqueta
  del commit, la despliega en el entorno de verificación y corre la prueba
  de humo (`scripts/prueba-de-humo.sh`).

## Problemas conocidos

- No hay notificación a cocina por WebSocket (RF-006.1) ni pago simulado
  (RF-005.1): el contrato los describe y el código no los implementa (D4).
- Las respuestas `default` no tienen prueba de contrato: provocarlas exige
  romper la base (D5).
- El validador del contrato da 4 advertencias: el servidor apunta a
  localhost y ninguna operación declara seguridad, porque la API no tiene
  inicio de sesión.
- No hay interfaces de usuario (tablet del mesero, aplicación del cliente,
  pantalla de cocina): el MVP es la API.
- No hay entorno alojado: el entorno de destino es el de verificación que
  el pipeline levanta en cada despliegue (política de entrega).
- Incidentes abiertos al corte: ninguno (`docs/incidentes.md`). Revisadas las ejecuciones #48, #50 y #52 del despliegue sobre `main`: 0 incidentes de despliegue. Los 3 intentos en rojo de la #48 fallaron en «Publicar imagen» por permiso de escritura del paquete en GHCR; no llegaron al entorno de destino y no cuentan como incidente. Las #50 y #52 son el ensayo de reversión.
## Requisitos de plataforma

- Docker para ejecutar la imagen publicada en GHCR.
- MySQL 8.0, con el esquema de `src/db/schema.sql`.
- Seis variables de entorno: `DB_HOST`, `DB_PORT`, `DB_USER`,
  `DB_PASSWORD`, `DB_NAME` y `PORT` (ver `src/.env.example`). Sus valores
  nunca van en la imagen ni en el repositorio.
- Para desarrollar: Node.js 22 y `npm ci` desde `src`.