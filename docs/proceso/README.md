# Paquete de acuerdos del equipo INTI MAR
## 1. Acuerdos de equipo
- **Disponibilidad:** Cada integrante declara sus franjas de trabajo semanales en el tablero de GitHub Projects (Evidencia: campo/nota de disponibilidad configurado en la vista del tablero de GitHub Projects).
- **Revisión:** Ningún Pull Request espera más de 24 horas sin recibir su primer comentario de revisión por un par (Evidencia: registro de marcas de tiempo entre la fecha de apertura del Pull Request y el primer comentario en GitHub).
- **Integración:** Ninguna rama de trabajo (`feature/`) permanece activa más de 3 días calendario sin integrarse a la rama `main` (Evidencia: historial de ramas y fechas de creación/merge en el registro de Git).
- **Respuesta:** Toda mención directa (@usuario) en issues, Pull Requests o comentarios de GitHub se responde dentro de 24 horas hábiles (Evidencia: marcas de tiempo en las respuestas dentro de los hilos de conversación de GitHub).

## 2. Definición de Terminado (5 a 8 criterios)
| # | Criterio | Evidencia que lo comprueba |
|---|----------|----------------------------|
| 1 | **Aprobación cruzada (Peer Review):** Ningún cambio de código o documentación se integra directamente a la rama `main` sin la aprobación de al menos un integrante del equipo de desarrollo distinto al autor original. | Historial de aprobaciones (*approved reviews*) registrado en la interfaz de Pull Requests en GitHub. |
| 2 | **Fidelidad al Contrato OpenAPI:** El endpoint y sus códigos de respuesta (`201`, `400`, `409`) cumplen al 100% con los esquemas de la especificación `openapi 3.2.0.txt`. | Captura de validación limpia (0 errores) en Swagger Editor o reporte de linter (*Spectral*) adjunto en el Pull Request. |
| 3 | **Pruebas de Integración Automatizadas:** El código cuenta con pruebas de integración HTTP automatizadas que verifican los casos de éxito y los escenarios de error previstos por el contrato. | Archivos de prueba en la carpeta de código y log de salida del runner de pruebas (consola en verde) ejecutado antes del merge. |
| 4 | ** Gobernanza de Commits: ** La nomenclatura y referencia del issue debe corresponder **siempre y únicamente al número asignado por GitHub (`#XX`)**. Todos los commits integrados a la rama ` main ` deben seguir el estándar ` tipo(componente): descripción (#XX) `. Prefijos o correlativos internos (como `[ISS-XX]`) son meramente descriptivos y **no deben ser usados** dentro del parentesis de referencia de GitHub. | Historial de commits en la rama ` main ` verificado a través del registro de Git (` git log ` ). |
| 5 | **Nomenclatura y Trazabilidad de Ramas:** Toda rama de trabajo sigue el formato `tipo/ISS-XX-nombre-corto` (ej. `feature/ISS-16-post-pedidos`), vinculando explícitamente la tarea a su issue correspondiente. | Nombre de la rama visible en la lista de branches o en el formulario del Pull Request. |
| 6 | **Sincronización de Documentación:** Si el código introducido modifica las instrucciones de configuración, levantamiento o ejecución del entorno local, es obligatorio actualizar el archivo `README.md` de la raíz. | Diferencia de cambios (*diff*) del archivo `README.md` visible dentro del Pull Request correspondiente. |

> **⚠️ Nota de Trazabilidad y Auditoría (Commits Históricos):**
> Se identificó una desviación en commits previos donde el uso del correlativo interno `[ISS-XX]` generó referencias automáticas a Pull Requests o Issues incorrectos en GitHub (por ejemplo, referencias a `#7` en lugar del Issue real `#24`). 
> Para fines de auditoría del código y trazabilidad, las vinculaciones correctas entre tareas, commits y sus Issues reales de GitHub quedan registradas formalmente en las notas aclaratorias de cada Issue en el tablero del proyecto y en el [Issue #27](https://github.com/ROONCHR/is1-2026--inti_mar-/issues/27).

## 3. Definición de Preparado
- **Criterios de Aceptación:** El elemento del Product Backlog declara explícitamente sus criterios de aceptación funcionales antes de ser admitido para el Sprint Planning.
- **Deuda de especificación:** Ningún elemento entra al Sprint si su deuda de especificación no declara explícitamente los campos: *Dónde*, *Qué falta*, *Destinatario de la deuda* y *Supuesto provisional asumido* (registrado en GitHub Projects con la etiqueta `deuda-especificacion`).

## 4. Declaración de fuente
La Definición de Terminado proviene de la Guía de Scrum (Schwaber y Sutherland, 2020).
Los acuerdos de equipo y la Definición de Preparado son decisión de este equipo y no figuran en esa fuente.

## 5. Vigencia
Fecha de acuerdo: 09/09/2026 
· Suscriben: Ronald Choquehuanca Rafael, Danny Yair Luque Pari, Stip Leonel Yordy Corimaya Chura, Luciano Fabricio Vélez Miranda, Oscar Alejandro Ticona Fernandez 
· Próxima revisión: 07/10/2026
