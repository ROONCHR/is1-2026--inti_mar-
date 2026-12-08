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
| 2026-12-06 | ciclo 2 (P5, D6): `POST /pedidos` responde 409 con `ErrorResponse` si el plato está agotado (plato 20) y si la cantidad supera el stock (plato 12, cantidad 1000) | Mutación local sin commitear: `PedidoService` traduce `PLATO_AGOTADO` a 400; `Expected: 409`, `Received: 400` en los 2 casos | Ninguno en el código: la prueba pasaba; la mutación se restauró con `git restore` | 2 de 2 pruebas pasan (suite completa 60 de 60) | #98 |

## Ronald Choquehuanca

| Fecha | Prueba | Salida roja | Cambio mínimo | Salida verde | PR |
| --- | --- | --- | --- | --- | --- |
| 2026-12-07 | ciclo 1 (P4, crearPedido 400): POST /pedidos responde 400 con `ErrorResponse` ante 5 cuerpos inválidos (`falta canal_origen`, `falta metodo_pago`, `items vacío`, `cantidad 0`, `valor fuera del enum`) | `npx jest tests/contrato --runInBand --runTestsByPath tests/contrato/crearPedido400.contrato.test.js --verbose` (Docker desechable mysql:8.4 + node:22.22.3-alpine3.22, DB `intimar_ci`, `node db/seed.js`): 5/5 fallos, cada caso `expect(res.statusCode).toBe(200)` — Expected: `200`, Received: `400` (línea 64); `Test Suites: 1 failed, 1 total` / `Tests: 5 failed, 5 total` | Se implementó la validación para devolver 400 con `ErrorResponse` (en vez de 500 o NaN) en `crearPedido` | 5/5 pruebas de contrato pasan; 12 suites / 58 PASS en la suite completa | #95 |

## Stip Corimaya

| Fecha | Prueba | Salida roja | Cambio mínimo | Salida verde | PR |
| --- | --- | --- | --- | --- | --- |
| 2026-12-07 | ciclo 1: PUT /platos/{id} responde 200 con un cuerpo que cumple el esquema Plato | `/precio: must be number` (precio llegaba como "30.00") | `PlatoService.actualizarStock` aplica `Number` al precio, igual que `obtenerPlato` (commit b3f3996) | 5 de 5 pruebas de contrato pasan; 63 de 63 en la suite completa | #102 |
| 2026-12-07 | ciclo 2: el cuerpo del 200 trae exactamente las claves declaradas | Mutación local sin commitear: `actualizarStock` devuelve un campo `extra`; `Expected - 0`, `Received + 1`, `"extra"` | Ninguno en el código: la prueba pasaba; la mutación se restauró con `git restore` | 5 de 5 pruebas pasan | #102 |
| 2026-12-07 | ciclo 3: responde 400 con ErrorResponse ante cantidad negativa y estado fuera del enum | Mutación local sin commitear: `responderError` responde `status(200)`; `Expected: 400`, `Received: 200` | Ninguno en el código: la prueba pasaba; la mutación se restauró con `git restore` | 5 de 5 pruebas pasan | #102 |
| 2026-12-07 | ciclo 4: responde 400 con ErrorResponse ante un id que no es entero | Misma mutación: `Expected: 400`, `Received: 200` | Ninguno en el código: la prueba pasaba; la mutación se restauró con `git restore` | 5 de 5 pruebas pasan | #102 |
| 2026-12-07 | ciclo 5: responde 404 con ErrorResponse si el plato no existe (cuerpo válido) | Misma mutación: `Expected: 404`, `Received: 200` | Ninguno en el código: la prueba pasaba; la mutación se restauró con `git restore` | 5 de 5 pruebas pasan | #102 |

## Oscar Ticona

| Fecha | Prueba | Salida roja | Cambio mínimo | Salida verde | PR |
| --- | --- | --- | --- | --- | --- |
| 2026-12-07 | obtenerPlato 200: responde 200 con un Plato que cumple el esquema | `Expected: 200`, `Received: 201` | Mutación local en PlatoController.js línea 23 (status 201), sin commitear, restaurada con git restore | 5 de 5 pruebas pasan | #108 |
| 2026-12-07 | obtenerPlato 200: no trae propiedades que el esquema Plato no declara | `Expected - 0`, `Received + 1` (clave `extra`) | Mutación local en PlatoController.js línea 23 (campo extra), sin commitear, restaurada con git restore | 5 de 5 pruebas pasan | #108 |
| 2026-12-07 | obtenerPlato 404: responde 404 con ErrorResponse si el plato no existe | `Expected: 404`, `Received: 410` | Mutación local en PlatoController.js línea 10 (404 a 410), sin commitear, restaurada con git restore | 5 de 5 pruebas pasan | #108 |
| 2026-12-07 | obtenerPlato 400: responde 400 con ErrorResponse si el id es abc o 0 | `Expected: 400`, `Received: 422` | Mutación local en PlatoController.js línea 10 (400 a 422), sin commitear, restaurada con git restore | 5 de 5 pruebas pasan | #108 |

