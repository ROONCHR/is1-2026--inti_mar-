# Panel de Métricas de Proceso: Semana 4

## 1. Indicadores Computables (Definición Adaptada)

| Indicador | Métrica Obtenida | Estimador | Ventana Temporal | Tamaño de Muestra | Responsable |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Tiempo de entrega de cambios | 0.0 horas | Mediana | Semanas 2 a 4 | N = 15 pull requests | Ronald Choquehuanca |
| Frecuencia de integración | 5.0 fusiones/semana | Tasa semanal | Semanas 2 a 4 (3 semanas) | N = 15 pull requests | Stip Corimaya |

> **Nota metodológica:** La mayoría de los pull requests fueron fusionados minutos después del primer commit (valores entre 0.0 y 0.2 horas), con una excepción de 27.1 horas. Por esta asimetría, se reporta la mediana en lugar del promedio, tal como establece la Ficha de Diseño.

## 2. Declaración de Indicadores Pendientes

* **Frecuencia de despliegue:** Pendiente por ausencia de entorno de producción en la nube y de un pipeline de despliegue continuo (CD). Se activará en la Semana 16 con la puesta en marcha de GitHub Actions y Docker/GHCR [Silabo_IS1_2026.md, S16].
* **Tasa de fallos de cambio:** Pendiente por ausencia de telemetría de errores y registro de incidentes en producción. Se activará en la Semana 16 [Silabo_IS1_2026.md, S16].
* **Tiempo de restauración del servicio:** Pendiente por ausencia de monitoreo de disponibilidad y sistema de alertas en un ambiente productivo. Se activará en la Semana 16 [Silabo_IS1_2026.md, S16].

## 3. Trazabilidad y Datos Crudos

* **Fecha de extracción:** 2026-09-15
* **Repositorio:** ROONCHR/is1-2026--inti_mar-
* **Fuente de los datos:** GitHub REST API, endpoint `/repos/{owner}/{repo}/pulls?state=closed`
* **Archivo de datos crudos:** [metricas_raw.json](./metricas_raw.json)
* **Enlace a confirmación de datos crudos:** [commit 996877b - metricas_raw.json](https://github.com/ROONCHR/is1-2026--inti_mar-/commit/996877beeae6f50904ff1ef039047a36009bbe35)

---
*IS1-2026 · UNJBG · Proyecto INTI MAR*