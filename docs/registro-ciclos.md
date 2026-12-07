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

| Fecha | Prueba | Salida roja | Cambio mínimo | Salida verde | PR |
| --- | --- | --- | --- | --- | --- |
| 2026-12-07 | obtenerPlato 200: responde 200 con un Plato que cumple el esquema | `Expected: 200`, `Received: 201` | Mutación local en PlatoController.js línea 23 (status 201), sin commitear, restaurada con git restore | 5 de 5 pruebas pasan | #108 |
| 2026-12-07 | obtenerPlato 200: no trae propiedades que el esquema Plato no declara | `Expected - 0`, `Received + 1` (clave `extra`) | Mutación local en PlatoController.js línea 23 (campo extra), sin commitear, restaurada con git restore | 5 de 5 pruebas pasan | #108 |
| 2026-12-07 | obtenerPlato 404: responde 404 con ErrorResponse si el plato no existe | `Expected: 404`, `Received: 410` | Mutación local en PlatoController.js línea 10 (404 a 410), sin commitear, restaurada con git restore | 5 de 5 pruebas pasan | #108 |
| 2026-12-07 | obtenerPlato 400: responde 400 con ErrorResponse si el id es abc o 0 | `Expected: 400`, `Received: 422` | Mutación local en PlatoController.js línea 10 (400 a 422), sin commitear, restaurada con git restore | 5 de 5 pruebas pasan | #108 |