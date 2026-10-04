# Plan de Mejora de Proceso (Sprint 2)

**Curso:** Ingeniería de Software I (IS1-2026) · **Equipo:** INTI MAR
**Práctica:** S07 · Cierre del Sprint 1 con Gobierno
**Origen:** Sprint Retrospective del Sprint 1 (ver [retrospectiva-sprint1.md](retrospectiva-sprint1.md))

Cada acción trae los cuatro datos obligatorios: cuello de botella o fricción que la origina (con evidencia), responsable, momento de entrada e indicador de verificación. Cada una está registrada en el Tablero de Gobernanza como elemento de tipo **Mejora de proceso**.

## Resumen

| # | Acción | Elemento | Responsable | Entrada | Indicador |
|---|---|---|---|---|---|
| 1 | Límite de tiempo en revisión | Procesos / Revisión | Danny Yair Luque Pari | Sprint 2 | Promedio en In Review < 24 h |
| 2 | Plantillas estrictas de Pull Request | Herramientas / Gobernanza | Ronald Choquehuanca Rafael | Semana 8 | 100 % de PR enlazados a un Issue válido y con descripción técnica |
| 3 | Límite de tamaño por Pull Request | Definición de Terminado / Calidad | Stip Leonel Yordy Corimaya Chura | Sprint 2 | 100 % de PR ≤ 200 líneas modificadas |

---

## Acción 1 (Procesos / Revisión): Límite de tiempo en revisión

- **Descripción:** Ningún Pull Request debe permanecer más de 24 horas en estado *In Review* sin un revisor asignado y activo.
- **Origen / Evidencia:** Retrasos de permanencia en la columna *In Review* (promedio de 5,0 días de espera en el Sprint 1, según el acta 3.3) y PR #18 fusionado sin revisión previa por pares (Fricción F1 del acta).
- **Responsable:** Danny Yair Luque Pari (Desarrollo / Pruebas).
- **Momento de entrada:** Sprint 2.
- **Indicador de verificación:** Tiempo promedio de permanencia en la columna *In Review* menor a 24 horas al finalizar el Sprint 2 (línea base: 5,0 días).

## Acción 2 (Herramientas / Gobernanza): Plantillas estrictas de Pull Request

- **Descripción:** Configuración e instrumentación del archivo `.github/pull_request_template.md` con un checklist obligatorio para vincular cada PR a su Issue correspondiente y exigir descripción técnica.
- **Origen / Evidencia:** Falta de trazabilidad detectada en el commit `fcb4f1f` (push directo a main sin Issue) y en el PR #18 fusionado sin descripción (Fricciones F1 y F5).
- **Responsable:** Ronald Choquehuanca Rafael (Administración del Repositorio).
- **Momento de entrada:** Semana 8 (periodo de consolidación del Producto 1).
- **Indicador de verificación:** 100 % de los PR creados en el Sprint 2 enlazados automáticamente a un Issue válido y con descripción técnica completada.

## Acción 3 (Definición de Terminado / Calidad): Límite de tamaño por Pull Request

- **Descripción:** Incorporar a la Definición de Terminado (DoD) un límite de tamaño máximo de 200 líneas de código modificadas por Pull Request (excluyendo archivos autogenerados o *mocks*).
- **Origen / Evidencia:** Dificultad y fatiga en la revisión por pares acumulada durante la integración de la rebanada vertical (PR #18).
- **Responsable:** Stip Leonel Yordy Corimaya Chura (Coordinación de Calidad).
- **Momento de entrada:** Sprint 2.
- **Indicador de verificación:** 100 % de los Pull Requests fusionados en el Sprint 2 con un tamaño menor o igual a 200 líneas de código modificadas.
