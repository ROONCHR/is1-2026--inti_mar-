# Registro de ciclos

Un ciclo es una prueba que falla primero, el cambio mínimo que la pone en verde y su evidencia. Formato: fecha, prueba, salida roja, cambio mínimo, salida verde y PR.

## Luciano Vélez

| Fecha | Prueba | Salida roja | Cambio mínimo | Salida verde | PR |
| --- | --- | --- | --- | --- | --- |
| 2026-11-19 | ciclo 1: usa el repositorio que recibe en el constructor | `TypeError: PedidoService is not a constructor` | Constructor de PedidoService con el repositorio por defecto y export de la clase | 12 de 12 pruebas pasan | #63 |
| 2026-11-19 | ciclo 2: registra el pedido con el pool que recibe y confirma la transacción | `TypeError: PedidoRepository is not a constructor` | Constructor de PedidoRepository con el pool por defecto | 13 de 13 pruebas pasan | #63 |
| 2026-11-19 | ciclo 3: suma las cantidades del mismo plato al verificar el stock | `Received promise resolved instead of rejected` | Función agruparItemsPorPlato | 14 de 14 pruebas pasan | #63 |
| 2026-11-20 | ciclo 4: guarda una fila por cada ítem pedido aunque el plato se repita | `Expected length: 2`, `Received length: 1` | El agrupado se usa solo para verificar stock, y los INSERT conservan los ítems originales | 27 de 27 pruebas pasan | #63 |
| 2026-11-27 | ciclo 5: si el rollback falla, el error que sube es el original y lleva el del rollback adjunto | `Expected: [Error: Deadlock found when trying to get lock]`, `Received: [Error: Connection lost: The server closed the connection.]` | Método `_deshacerSinPerderElError` (commit e6f0fbd) | 36 de 36 pruebas pasan | #78 |

## Danny Yair Luque

| Fecha | Prueba | Salida roja | Cambio mínimo | Salida verde | PR |
| --- | --- | --- | --- | --- | --- |
| 2026-12-06 | ciclo 1 (P9, D2): JSON malformado en `POST /pedidos` y `PUT /platos/15` responde 400 con `ErrorResponse` | `must have required property 'codigo'` (también `mensaje` y `timestamp`) | Manejador de errores en `app.js` para `entity.parse.failed` (commit acac4ad) | 70 de 70 pruebas pasan | #107 |

## Ronald Choquehuanca

## Stip Corimaya

## Oscar Ticona