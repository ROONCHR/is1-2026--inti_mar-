# Inventario de estado local — Semana 14 (factor VI)

Revisado sobre el tronco al integrar el factor III y el XI. Regla: los procesos no tienen estado y no comparten nada; lo que debe persistir vive en un servicio de respaldo (Wiggins, 2017, factor VI).

| Módulo | Dónde guarda algo el proceso | ¿Es estado entre peticiones? | Dónde vive lo que persiste |
| --- | --- | --- | --- |
| Pedidos (`PedidoController`, `PedidoService`, `PedidoRepository`) | Instancias únicas de servicio y repositorio creadas al cargar el módulo; solo guardan referencias | No | Tablas `pedidos` y `pedido_items` de MySQL, en una transacción con `SELECT … FOR UPDATE` |
| Platos (`PlatoController`, `PlatoService`, `PlatoRepository`) | Instancia única de `PlatoService`; solo guarda la referencia al repositorio | No | Tabla `platos` de MySQL |
| Conexión (`db/connection.js`) | Pool de hasta 10 conexiones, creado en el primer uso | No: es un recurso del servicio de respaldo, no un dato del negocio | — |
| Registro de eventos (`registroEventos.js`) | Nada: escribe cada evento en la salida estándar | No | Lo guarda el entorno de ejecución (factor XI) |
| Disco | Ningún módulo escribe archivos | No | — |

Sesiones de usuario: no existen todavía (la API no tiene inicio de sesión). Cuando se agreguen, el estado de sesión irá en un token firmado o en un almacén con expiración, nunca en la memoria del proceso.

Evidencia ejecutable: `src/tests/procesosSinEstado.test.js` carga dos instancias independientes de la API, registra un pedido en una y comprueba que la otra ve el stock descontado.