# Registro de hallazgos
## Auditoría contra el perfil básico de ISO/IEC 29110

## 1. Identificación

- **Equipo auditado:** INTI MAR (Ronald Choquehuanca Rafael, Danny Yair Luque Pari, Stip Leonel Yordy Corimaya Chura, Luciano Fabricio Velez Miranda, Oscar Alejandro Ticona Fernandez).
- **Equipo auditor:** B-5 VetCare (Cristian Chura Peralta, Luis David Cruz Llica, Jose Antonio Vilcanqui Chambi, Alexis Erik Ricardo Condori Rivera).
- **Fecha de la auditoría:** 13/10/2026.
- **Alcance:** Semanas 1 a 7.
- **Estado del repositorio auditado:** rama `main` en el commit `7380062` (13/10/2026).

## 2. Método y límites

Se contrastó la evidencia declarada contra los catorce resultados de ISO/IEC 29110-5-1-2:2025 (6.2 y 7.2) con el checklist del curso y sus tres estados. Solo se consideró lo que el auditor pudo abrir con fecha verificable.

## 3. Verificación previa: condiciones de entrada

| Condición de entrada | Evidencia declarada por el auditado | Observación del auditor |
|---|---|---|
| Acuerdo del proyecto documentado, aprobado y en línea base antes del inicio | No declarada (celda vacía) | Se encontró el tag `linea-base-heredada` (28/08/2026, `06a385e`) y el README con el paquete heredado, pero el auditado no lo declaró ni enlazó un acuerdo aprobado. |
| Estudio de factibilidad antes del inicio | No declarada | No se encontró evidencia. |
| Equipo asignado y capacitado | No declarada | El README raíz lista 5 integrantes con código y rol; no se declaró como evidencia. |
| Ciclo de vida documentado | No declarada | Existe `S02_Expediente_Proceso_INTIMAR.pdf` (PR #17, 03/09/2026) con «mapeo SWEBOK y justificación del ciclo de vida»; no se declaró aquí. |
| Bienes, servicios e infraestructura disponibles | No declarada | Repositorio y tablero disponibles; no hay workflows de GitHub Actions en el repositorio. |

## 4. Tabla de hallazgos

| Resultado | Evidencia abierta (enlace y fecha) | Estado | Observación del auditor | Auditor |
|---|---|---|---|---|
| **PM.O1 (6.2)** | `S02_Expediente_Proceso_INTIMAR.pdf` (PR #17, 03/09/2026) · `velocidad_burndown.md` (24/09/2026) | Evidenciado en parte | El enlace declarado apunta a una rama feature; el archivo también está en `main`. El reporte de velocidad declara inicio 03/09 y estimación de 30 PH. Falta revisión y aceptación del plan por el cliente; no hay un plan con recursos asignados. | B-5 |
| **PM.O2 (6.2)** | Commit `470e8e7` (24/09/2026) · `reporte-velocidad-cierre.md` (04/10/2026) · `plan-mejora-sprint1.md` (04/10/2026) | Evidenciado en parte | Se monitorea el avance (parcial 18 de 30 PH al 23/09; cierre 21 PH). El reporte de cierre deja «[completar]» en puntos comprometidos y pendientes; el parcial proyecta 26 días y cierre 09/10, mientras el de cierre usa 10 días hábiles. Falta aprobación del cliente a los cambios del plan y registro de aceptación. | B-5 |
| **PM.O3 (6.2)** | Lista de issues (12 issues, 26/08 a 13/10/2026) · PR #9, #10 y #11 de cambios al OpenAPI (01-02/09/2026) | Evidenciado en parte | El enlace declarado es la lista general, no un issue concreto. Los cambios al contrato se registran en PR, pero no hay análisis de impacto en costo, cronograma o técnica ni aprobación del cliente. No se encontraron issues con la etiqueta `deuda-especificacion` que exige su propia DoR. | B-5 |
| **PM.O4 (6.2)** | `retrospectiva.md` (24/09/2026) · `Retrospectiva-sprint1.pdf` (04/10/2026) · README de acuerdos (09/09/2026) | Evidenciado en parte | Hay reuniones de revisión del equipo con acuerdos registrados (5 fricciones con responsable). El enlace declarado apunta a una rama que se fusionó a `main` recién el 13/10 (PR #35). Faltan reuniones con el cliente; los acuerdos de la retrospectiva no se cumplen (ver PM.O7). El plan de mejora cita `retrospectiva-sprint1.md`, archivo que no existe. | B-5 |
| **PM.O5 (6.2)** | Vista 6 «Deuda y Mejoras» (3 elementos, creados 30/09/2026) | Evidenciado en parte | La fecha declarada (29/10/2026) es posterior a la auditoría. La vista contiene solo deuda técnica (ISS-31, 32 y 33), no un registro de riesgos. Las fricciones de la retrospectiva identifican problemas durante el proyecto. Falta un registro de riesgos con probabilidad e impacto. | B-5 |
| **PM.O6 (6.2)** | Release `v0.2.0-vertical-slice` (04/09/2026) · tag `linea-base-heredada` (28/08/2026) · DoD, criterios 4 y 5 (convención de commits y ramas) | Evidenciado en parte | Hay estrategia de ramas y commits, línea base etiquetada y release. Falta control efectivo: el commit `fcb4f1f` (22/09) entró directamente a `main` sin PR, y la propia DoD reconoce referencias erróneas a issues. Además, `src/.env` con credenciales de base de datos está versionado en `main`. | B-5 |
| **PM.O7 (6.2)** | README de acuerdos y DoD (09/09/2026; revisado 29/09/2026) | Evidenciado en parte | La fecha declarada (29/02/2026) no existe. La DoD exige aprobación de un par antes de integrar a `main`, pero los PR #17, #18, #20, #22, #25, #26 y #35 muestran «No reviews». La acción 2 del plan de mejora (plantilla de PR, entrada Semana 8) no tiene `.github/pull_request_template.md` en `main` al 13/10. | B-5 |
| **SI.O1 (7.2)** | Tablero (13/10/2026) · Issue #24 (23/09 a 24/09/2026) · Issue #19 (09/09 a 10/09/2026) | Evidenciado en parte | Las tareas se ejecutan y se cierran con PR. ISS-01 (rebanada vertical) figura «In progress» aunque el issue #16 se cerró el 04/09; el plan estima 30 PH y la suma de estimaciones Done del tablero da 21; ISS-01 no tiene estimación. | B-5 |
| **SI.O2 (7.2)** | `docs/arquitectura` (SAD v1.0, 02/09/2026) · DoR en README de acuerdos (09/09/2026) | Evidenciado en parte | Hay SAD heredado en línea base y una DoR con criterios de aceptación. Falta especificación de requisitos con análisis de corrección y capacidad de prueba, aprobación del cliente y trazabilidad requisito-cliente a requisito-software. | B-5 |
| **SI.O3 (7.2)** | `docs/contratos` (`openapi 3.2.0.txt`, 01-02/09/2026) · SAD v1.0 | Evidenciado en parte | Hay arquitectura y contrato de interfaces en el repositorio. El contrato está como `.txt`, no como `.yaml` o `.json` validable. No se encontró una matriz de trazabilidad con los requisitos. | B-5 |
| **SI.O4 (7.2)** | Commit `50a5193` (03/09/2026) · `pedidos.test.js` | Evidenciado en parte | Se implementa el componente `POST /pedidos` con cuatro pruebas de integración HTTP (201, 400, 409 y 400). No hay pruebas unitarias; el propio catálogo de deuda lo reconoce (hallazgo 1, ISS-31). | B-5 |
| **SI.O5 (7.2)** | Release `v0.2.0-vertical-slice` (`d033ba6`, 03-04/09/2026) · `pedidos.test.js` | Evidenciado en parte | Se integró la rebanada vertical con pruebas. El auditado declara que no hay informe de pruebas ni CI; se confirma que no hay workflows en el repositorio. | B-5 |
| **SI.O6 (7.2)** | Release `v0.2.0-vertical-slice` (04/09/2026) · README raíz | Evidenciado en parte | Hay una versión en línea base. Falta documentación de usuario, operación y mantenimiento: el README raíz dice «Cómo se levanta: Pendiente hasta la semana 2» y `src/README.md` dice «Se completa desde la semana 2». Ambos seguían sin actualizarse al 13/10. | B-5 |
| **SI.O7 (7.2)** | PR #35 (04/10 a 13/10/2026) | Evidenciado en parte | Se confirma lo declarado por el auditado: solo hay verificación automática (Quality Gate) y «No reviews». Ninguno de los PR revisados tiene revisión humana registrada, en contradicción con el criterio 1 de su DoD. | B-5 |

### 4.1. Tres hallazgos más graves

1. **PM.O7 / SI.O7:** la DoD exige aprobación de un par, pero ningún PR auditado tiene revisión humana («No reviews»).
2. **PM.O6:** hay credenciales de base de datos versionadas en `src/.env` y un push directo a `main` (`fcb4f1f`).
3. **PM.O2 / SI.O1:** los reportes de velocidad se contradicen (30 PH frente a 21 PH; 26 días frente a 10 días hábiles) y el reporte de cierre contiene campos «[completar]».

### 4.2. Firmas del equipo auditor

| Integrante | Código de estudiante | Firma |
|---|---|---|
| Cristian Chura Peralta | 2017-119049 | <img width="273" height="138" alt="Chura_firma" src="https://github.com/user-attachments/assets/bcaad89d-2dd3-40a0-bb13-193295050cd6" /> |
| Luis David Cruz Llica | 2024-119060 | <img width="262" height="146" alt="Cruz_firma" src="https://github.com/user-attachments/assets/8b005ce1-7f9b-460d-93f0-79ef77c8ed45" /> |
| Jose Antonio Vilcanqui Chambi | 2023-119017 | <img width="292" height="143" alt="Vilcanqui_firma" src="https://github.com/user-attachments/assets/8ee5491e-5051-4a74-a06e-b83e17047af1" /> |
| Alexis Erik Ricardo Condori Rivera | 2023-119015 | <img width="302" height="177" alt="Condori_firma" src="https://github.com/user-attachments/assets/f31c2cd5-e04e-4e40-8d5a-c92d32779491" /> |

## 5. Respuesta del auditado

### 5.1. Respuestas al Proceso de Gestión de Proyecto (PM)

#### PM.O1. Planificación del Proyecto

**Respuesta:** Se acepta el hallazgo. En el contexto académico del curso, la función del Cliente / Product Owner es asumida de forma asíncrona por la cátedra a través del SAD y el Catálogo de Requisitos heredados; la aceptación formal se consolida con la entrega y defensa del Producto 1 (Semana 8/9). Se formaliza la matriz de asignación de recursos y responsabilidad por integrante en la Sección 8 del Expediente de Proceso.

#### PM.O2. Monitoreo y Control del Avance

**Respuesta:** Se reconoce la inconsistencia entre los puntos planificados (30 PH) y los finalmente cerrados en Done (21 PH). Los 9 PH no completados corresponden a refinamientos de infraestructura diferidos. Se estandariza el reporte de avance expresando la métrica en días hábiles (10 días de ejecución) y corrigiendo las plantillas incompletas en el documento final.

#### PM.O3. Evaluación de Cambios

**Respuesta:** Se acepta la observación. Los ajustes al contrato OpenAPI se gestionaron de forma reactiva mediante Pull Requests sin un análisis formal de impacto previo. Como acción correctiva para el Sprint 2, todo cambio al contrato exigirá la apertura de un Issue etiquetado como `deuda-especificacion`, con su respectiva evaluación de impacto antes de autorizar un PR.

#### PM.O4. Reuniones de Revisión y Acuerdos de Equipo

**Respuesta:** Se aclara que el PR #35 consolida el paquete de gobernanza de la Semana 07. Sin embargo, se reconoce que el archivo exacto `Retrospectiva-sprint-1.md` no se identificó con ese nombre; el archivo sí existe con otro nombre: `retrospectiva.md`.

#### PM.O5. Gestión de Riesgos

**Respuesta:** Se acepta la observación sobre la fecha errónea y la ausencia de una matriz formal de riesgos. Las fricciones identificadas en las retrospectivas del Sprint 1 se migran formalmente al archivo `/docs/proceso/registro-riesgos.md`, incorporando la estimación cuantitativa de probabilidad e impacto para el Sprint 2.

#### PM.O6. Gestión de la Configuración

**Respuesta (hallazgo crítico aceptado):** Se reconoce que el commit `fcb4f1f` violó la gobernanza al ingresar directamente a `main` sin PR. El equipo reconoce la presencia del archivo `src/.env` en el repositorio, por lo que se eliminará y se creará un archivo `.env.example` en Git. Este contendrá la estructura de las variables, con instrucciones o valores de demostración para que cualquiera pueda implementar el sistema.

#### PM.O7. Aseguramiento de la Calidad (V&V)

**Respuesta:** Se acepta el hallazgo sobre la fecha ficticia y la falta de revisiones por pares registradas («No reviews») en GitHub. Esto ratifica la Fricción F1 detectada por el propio equipo. Se activa la Acción 1 del Plan de Mejora para exigir técnicamente la aprobación de al menos un revisor humano antes de cada fusión hacia `main` durante el Sprint 2.

### 5.2. Respuestas al Proceso de Implementación de Software (SI)

#### SI.O1. Ejecución de Tareas de Construcción

**Respuesta:** Se acepta la falta de sincronización entre el estado del Issue #16 en GitHub Projects y el catálogo de estimaciones. Se regulariza el tablero Kanban fijando la velocidad real de cierre del Sprint 1 en 21 PH en Done.

#### SI.O2. Especificación de Requisitos de Software

**Respuesta:** Se reconoce que la especificación de requisitos proviene del SAD heredado y el contrato OpenAPI. La matriz de trazabilidad requisito-cliente a requisito-software se consolida de forma explícita en la Sección 1 y el anexo del Expediente de Proceso.

#### SI.O3. Diseño Arquitectónico y de Interfaces

**Respuesta:** Se acepta la observación sobre el formato del contrato OpenAPI. Se convierte el archivo `openapi_3.2.0.txt` a formato `.yaml` dentro del repositorio para habilitar la validación sintáctica automatizada mediante linters de arquitectura en la siguiente etapa.

#### SI.O4. Construcción e Integración de Componentes

**Respuesta:** Se confirma el hallazgo del auditor: la rebanada vertical `POST /pedidos` cuenta con cuatro pruebas de integración HTTP, pero carece de pruebas unitarias en la capa de servicios. Esta deficiencia fue registrada formalmente como la DEUDA-01 del catálogo de deuda técnica y se encuentra protegida por la Fitness Function declarada.

#### SI.O5. Pruebas e Integración del Software

**Respuesta:** Se precisa que la ejecución automatizada de pruebas dentro de un pipeline de Integración Continua (CI/CD) no formaba parte del alcance de la Unidad 1 (Semanas 1 a 8), y está programada para su instrumentación con GitHub Actions en la Semana 15.

#### SI.O6. Entrega y Documentación del Producto

**Respuesta (hallazgo aceptado):** Se reconoce que los archivos `README.md` de la raíz y de `src/` mantenían textos desactualizados de la Semana 2. Se actualizan de inmediato en la rama principal, incorporando las instrucciones de instalación local, configuración de variables de entorno y ejecución de la rebanada vertical.

#### SI.O7. Verificación y Validación del Producto

**Respuesta:** Se confirma la ausencia de evidencias de revisión humana en los Pull Requests del Sprint 1, lo cual constituye el insumo principal que justifica el Plan de Mejora de Proceso y la instrumentación de reglas en el repositorio para el Sprint 2.

## 6. Hipótesis de la Semana 7

### 6.1. Gestión de Proyecto (PM)

- **Hipótesis confirmada:** El uso de GitHub Projects para la planificación (PM.O1), el seguimiento del Burndown (PM.O2) y el registro de la retrospectiva (PM.O4) se valida como evidencia del proceso de gestión.
- **Hipótesis corregida:** La hipótesis de que la vista «Deuda y Mejoras» cubría la gestión de riesgos (PM.O5) fue refutada al constatar únicamente deuda técnica. Se corrige la hipótesis aclarando que el Registro de Riesgos formal se creará para el Sprint 2.

### 6.2. Implementación de Software (SI)

- **Hipótesis confirmada:** La línea base del SAD v1.0 y la especificación OpenAPI sostienen los resultados de requisitos (SI.O2) y arquitectura (SI.O3), mientras que `pedidos.test.js` respalda la construcción de la rebanada vertical (SI.O4).
- **Hipótesis corregida:** Se corrige la hipótesis sobre la entrega de producto y pautas de operación (SI.O6) y verificación automatizada (SI.O5 / SI.O7), reconociendo que los reportes de pruebas formales y guías de usuario pertenecen al ensamblado del MVP en la Unidad 2 (Semanas 10 a 16).

## 7. Acciones derivadas

### Acción 1. PM.O7 y SI.O7

- **Acción de mejora derivada:** Configurar la restricción de merge en `main`, exigiendo la aprobación explícita de un par, y crear la plantilla `.github/pull_request_template.md`.
- **Responsable individual:** Danny Yair Luque Pari.
- **Momento de entrada:** Semana 8.
- **Indicador cuantitativo de verificación:** 100 % de los Pull Requests fusionados en el Sprint 2 con aprobación registrada de un par.

### Acción 2. PM.O6

- **Acción de mejora derivada:** Retirar `src/.env` del índice de Git y crear un archivo `.env.example` en Git. Este contendrá la estructura de las variables, con instrucciones o valores de demostración.
- **Responsable individual:** Ronald Choquehuanca Rafael.
- **Momento de entrada:** Semana 8.
- **Indicador cuantitativo de verificación:** Cero credenciales expuestas en el repositorio y presencia del archivo `.gitignore` verificada.

### Acción 3. PM.O2 y SI.O1

- **Acción de mejora derivada:** Unificar el reporte de velocidad de cierre sobre la escala oficial de 10 días hábiles (2 semanas) y eliminar las marcas «[completar]».
- **Responsable individual:** Oscar Alejandro Ticona Fernandez.
- **Momento de entrada:** Semana 8.
- **Indicador cuantitativo de verificación:** Reporte de velocidad de cierre actualizado en `/docs/proceso/` sin campos pendientes.

### Acción 4. PM.O5

- **Acción de mejora derivada:** Elaborar el documento formal de Registro de Riesgos (`/docs/proceso/registro_riesgos.md`), evaluando probabilidad e impacto.
- **Responsable individual:** Stip Leonel Yordy Corimaya Chura.
- **Momento de entrada:** Sprint 2.
- **Indicador cuantitativo de verificación:** Matriz de riesgos publicada en `/docs/proceso/` con al menos cuatro riesgos identificados.

### Acción 5. SI.O4 y SI.O5

- **Acción de mejora derivada:** Desarrollar pruebas unitarias para `PedidoService` e instrumentar la medición de cobertura en SonarCloud.
- **Responsable individual:** Luciano Fabricio Vélez Miranda.
- **Momento de entrada:** Sprint 2.
- **Indicador cuantitativo de verificación:** Cobertura de pruebas unitarias e integración mayor o igual al 80 %, reportada en SonarCloud.

### Acción 6. SI.O3. Diseño Arquitectónico y de Interfaces

- **Acción de mejora derivada:** Convertir el archivo del contrato `openapi_3.2.0.txt` a formato `.yaml` en `docs/contratos/` e instrumentar la validación sintáctica automatizada mediante linters de arquitectura en el pipeline.
- **Responsable individual:** Stip Leonel Yordy Corimaya Chura.
- **Momento de entrada:** Sprint 2 (Unidad 2).
- **Indicador cuantitativo de verificación:** 100 % del contrato OpenAPI estructurado en formato `.yaml` y validado sin errores sintácticos por el linter.

### Acción 7. SI.O6. Entrega y Documentación del Producto

- **Acción de mejora derivada:** Actualizar la documentación de despliegue en los archivos `README.md` de la raíz y de `src/`, incorporando la guía paso a paso de instalación local, configuración de variables de entorno y ejecución de la rebanada vertical.
- **Responsable individual:** Luciano Fabricio Vélez Miranda.
- **Momento de entrada:** Semana 8.
- **Indicador cuantitativo de verificación:** 100 % de los pasos de instalación local verificados y replicables desde una instalación limpia.
