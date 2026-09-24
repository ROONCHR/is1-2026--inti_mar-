# Catálogo Priorizado de Deuda Técnica (Semana 6)

## 1. Métricas de Objeto del Análisis (SWEBOK v4.0 §7, 2.3.1)

* **Alcance:** Código heredado de Diseño de Sistemas (DS) y Rebanada Vertical (`POST /pedidos`).
* **Tamaño (LOC):** 521 líneas de código analizadas.
* **Complejidad y Duplicación:** 0.0% de código duplicado reportado.

---

## 2. Catálogo Priorizado de Hallazgos

| Prioridad | Hallazgo | Severidad | Tipo | Esfuerzo de Remediación | Responsable |
| :---: | :--- | :---: | :---: | :---: | :--- |
| **1** | Cobertura parcial de pruebas del endpoint `POST /pedidos`: solo existen 4 pruebas de integración HTTP (supertest + MySQL real); faltan pruebas unitarias del `PedidoService` y del dominio, y no se cubren validaciones como `TELEFONO_REQUERIDO`, `DIRECCION_REQUERIDA`, `CANAL_ORIGEN_INVALIDO`, `METODO_PAGO_INVALIDO`, `ITEMS_INVALIDOS`, `CUERPO_INVALIDO` y `PLATO_NO_ENCONTRADO` | Alta | Prueba | 3h | Danny Yair Luque Pari |
| **2** | Acoplamiento sin inyección de dependencias en la capa service→repository→pool: `PedidoService` depende del singleton `PedidoRepository` (`src/services/PedidoService.js:1`) y este del pool de (`src/repositories/PedidoRepository.js:1` → `db/connection.js:1`), impidiendo aislar el service para pruebas unitarias. | Media | Diseño | 2h | Luciano Fabricio Velez Miranda |
| **3** | Exposición implícita de la tecnología por defecto del framework (cabecera `x-powered-by: Express`) en `src/src/app.js:5` | Baja | Código | 5 min | Stip Leonel Yordy Corimaya Chura |

---

## 3. Criterio de Análisis y Clasificación

* **Severidad Alta / Prueba:** La cobertura parcial impide detectar regresiones en las validaciones del pedido antes de desplegar.
* **Severidad Media / Diseño:** El acoplamiento sin inyección de dependencias dificulta el mantenimiento y el testing unitario del módulo de pedidos, y acopla la capa de servicio al motor MySQL.
* **Severidad Baja / Código:** Detectado automáticamente por SonarQube. Se mitiga agregando `app.disable('x-powered-by');` en la configuración del servidor Express.