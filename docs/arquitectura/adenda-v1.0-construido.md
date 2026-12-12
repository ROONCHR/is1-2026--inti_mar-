# Adenda al SAD v1.0: lo construido en el MVP v1.0

El SAD v1.0 heredado de Diseño de Sistemas (`docs/arquitectura`, PDF) no se
edita. Esta adenda registra, para la auditoría física de la configuración
(IEEE Computer Society, 2024, KA 8, § 5.2, p. 8-12), en qué coincide y en qué
no el diseño con el producto construido, sobre el commit `ef25c764fd54a7544f2110a2944b8ca38551e11f`.
Lo que falta se declara como desviación en el Producto 2.

## Contenedores (SAD, 5.2)

| Elemento del SAD | Lo construido | Estado | Decisión |
|---|---|---|---|
| API Backend Server (Node.js + Express, REST y Socket.io) | `src/` con Express (REST); sin Socket.io | Parcial | Desviación: sin WebSocket (D4) |
| Base de datos MySQL 8.0 | `src/db/schema.sql`, MySQL 8.0 | Coincide | Ninguna |
| Tablet Web App (meseros) | No existe | No construido | Fuera del MVP: el MVP es la API |
| Customer Web App (clientes) | No existe | No construido | Fuera del MVP |
| Kitchen & Admin Dashboard | No existe | No construido | Fuera del MVP |

## Componentes del API Backend Server (SAD, 5.3)

| Elemento del SAD | Lo construido | Estado | Decisión |
|---|---|---|---|
| PedidoController | `src/src/controllers/PedidoController.js` | Coincide | Ninguna |
| MenuController | `src/src/controllers/PlatoController.js` | Coincide con otro nombre | Se documenta el nombre construido |
| UsuarioController, ReporteController | No existen | No construido | UsuarioController: desviación (RF-004.1 y RF-004.2 son Must-Have en el SAD y no están en D1 a D6). ReporteController: fuera del MVP (RF-009.1 y RF-009.2, Should-Have) |
| PedidoService (Facade) | `src/src/services/PedidoService.js` | Parcial: orquesta el pedido y el stock; no despacha eventos a cocina | Desviación (D4) |
| StockService | Repartido: `src/src/domain/reglasStock.js`, `src/src/services/PlatoService.js` y el descuento con `AGOTADO` en `src/src/repositories/PedidoRepository.js` | No coincide: no hay un servicio único | Se documenta la responsabilidad repartida |
| KitchenGatewayService | No existe | No construido | Desviación (D4) |
| PagoSimuladoService (Strategy) | No existe: solo se valida `metodo_pago` | No construido | Desviación (D4) |
| MySQLPedidoRepository, MySQLPlatoRepository | `src/src/repositories/PedidoRepository.js` y `src/src/repositories/PlatoRepository.js` | Coincide con otro nombre | Se documenta el nombre construido |
| MySQLUsuarioRepository | No existe | No construido | Desviación, la misma de UsuarioController (RF-004.1 y RF-004.2) |
| YapeApiAdapter | No existe | No construido | Desviación (D4): el pago simulado (RF-005.1) quedó fuera del MVP v1.0 y solo se valida `metodo_pago` |
| ExternalDeliveryAdapter | No existe | No construido | Fuera del MVP (RF-008.1) |

## Despliegue

| Elemento del SAD | Lo construido | Estado | Decisión |
|---|---|---|---|
| Un solo contenedor Node.js/MySQL (SAD 3.5 y ADR-001; el SAD no tiene una vista de despliegue aparte) | Imagen de `src/Dockerfile` publicada en GHCR con la etiqueta del commit; MySQL 8.0 como servicio del entorno de verificación | Parcial: la imagen lleva solo Node.js y MySQL corre como contenedor de servicio aparte | Desviación de entorno: no hay entorno alojado (política de entrega) |