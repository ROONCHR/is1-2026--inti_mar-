# Guía de contribución del proyecto INTI MAR

**Proyecto:** Sistema de Pedidos y Atención al Cliente, Cevichería INTI MAR
**Curso:** Ingeniería de Software I (IS1-2026), UNJBG
**Estrategia:** desarrollo basado en tronco (*trunk-based development*)



---

## 1. Propósito y alcance

Esta guía fija las políticas de ramas, commits, etiquetas y dependencias que obligan a todos los integrantes del equipo. Su objetivo es que el tronco (`main`) siempre funcione: nada entra a él sin revisión de otro integrante y sin el control de comportamiento. Rige desde su integración; el historial anterior no se reescribe (Chacon y Straub, 2014, sección 3.6, p. 100).

Es la estrategia de control de versiones del equipo. Cubre: la herramienta y el repositorio del producto (Git y el repositorio de GitHub del equipo), la identificación y el control de versiones (etiquetas anotadas, sección 6) y la entrega de cambios (secciones 3 y 7).

Respaldo y recuperación, y acceso al repositorio: [el equipo declara aquí cómo se respalda el repositorio y quién tiene qué permisos; esta guía no lo asume].

---

## 2. Cómo preparar el entorno de trabajo

1. Clonar el repositorio y entrar a la carpeta `src`.
2. Instalar las dependencias con `npm install`.
3. Tener MySQL instalado y en ejecución, y definir las variables de entorno `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` y `PORT`. Nunca se suben credenciales reales al repositorio.
4. Ejecutar el **control de comportamiento** (el de la Semana 10), antes de empezar y después de cada cambio:
   * `npm test`. Atención: antes de las pruebas se ejecuta `db/seed.js`, que corre `db/schema.sql`: borra y vuelve a crear las tablas `platos`, `pedidos` y `pedido_items` de la base `intimar_db` con los datos semilla. Los datos que tengas en esas tablas se pierden.
   * Un `POST /api/pedidos` con el archivo `pedido-prueba.json` y comparar la respuesta con la de antes (cambian el identificador del pedido, el código de comanda y la fecha; se compara el estado y el monto total).

---

## 3. El camino de un cambio

1. **Elemento del tablero:** tomar un elemento del tablero del Sprint en estado `Ready`.
2. **Rama de tema:** crearla desde `main` con la nomenclatura de la sección 4.
3. **Commits:** cambios pequeños y lógicamente separados, con la forma de la sección 5.
4. **Control de comportamiento:** ejecutarlo antes y después. Si el resultado cambia, se deshace el cambio.
5. **Pull request:** abrirlo con la plantilla `.github/pull_request_template.md`.
6. **Revisión:** la aprueba un integrante distinto del autor (sección 7).
7. **Integración:** la hace el revisor que aprobó, con *merge commit* (sin *squash*), y se elimina la rama de tema.

Un elemento está terminado cuando su cambio está integrado al tronco según esta política, no cuando está en una rama. (Propuesta de adición a la Definición de Terminado, regla del curso.)
- Un elemento está terminado cuando el pipeline lo desplegó desde el tronco y la prueba de humo pasó en el entorno de destino.
---

## 4. Política de ramas

| Regla | Fuente |
|---|---|
| El tronco es `main`. | Regla del curso |
| Nomenclatura de ramas de tema: `feature/ISS-XX-nombre-corto`, `fix/ISS-XX-nombre-corto`, `docs/ISS-XX-nombre-corto`, `refactor/ISS-XX-nombre-corto`. `XX` es el número del issue. | Chacon y Straub (2014), sección 3.4 |
| **Vida máxima de una rama: 24 horas calendario**, contadas desde el primer commit hasta su integración. Es la referencia de la fuente («menos de un día»). | Forsgren et al. (2018), cap. 4 |
| **Máximo de ramas abiertas a la vez: 5, una por integrante.** Es mayor que el «menos de tres» de la fuente y se justifica así: son cinco integrantes y el ensayo del ciclo completo exige que todos integren un cambio en la misma sesión. | Forsgren et al. (2018), cap. 4; justificación del equipo |
| Si un cambio no cabe en 24 horas, se parte en sub-issues con pull requests incrementales. Cada uno deja el tronco funcionando. | Regla del curso (regla de partición) |
| Una rama que supera su vida se parte o se cierra, y su trabajo se registra en el tablero. | Regla del curso |
| No se usan interruptores de funcionalidad. | Regla del curso |
| **Prohibido** el push directo a `main`, el `force push`, reescribir o borrar el historial del tronco, y reorganizar (*rebase*) commits ya publicados. | Chacon y Straub (2014), sección 3.6, p. 100 |

---

## 5. Política de commits

* **Formato:** `tipo(alcance): descripción en imperativo (#issue)`
* **Tipos permitidos:** `feat`, `fix`, `docs`, `test`, `refactor`, `style`, `chore`. El prefijo de tipo es una convención que el equipo declara aquí; no está en la bibliografía de la unidad.
* **Idioma:** español, verbo en imperativo: «agrega», «corrige», «extrae», «elimina», no «agregado» ni «se agregó» (Chacon y Straub, 2014, p. 131).
* **Primera línea:** no supera los 50 caracteres, contando el tipo y el `(#issue)`. La fuente dice «unos 50»; el equipo lo fija como máximo para poder comprobarlo (Chacon y Straub, 2014, p. 131).
* **Cuerpo:** una línea en blanco y, debajo, la motivación del cambio y qué hacía antes. Va ajustado a unos 72 caracteres por línea (p. 131).
* **Cada commit es un conjunto de cambios lógicamente separado.** Antes de confirmar se ejecuta `git diff --check` (p. 130).
* **Trazabilidad:** la primera línea incluye el número del issue del tablero. En un refactor, el cuerpo nombra además la heurística (por ejemplo `G30`) y el resultado del control de comportamiento (regla del curso, igual que en la Semana 10).

Ejemplo:

```
refactor(pedidos): extrae reservarPlatos (#42)

Heurística G30. Saca de registrarPedidoTransaccional el bucle que
bloquea y revisa el stock; la función hacía cuatro cosas.
Control de comportamiento: sin cambios.
```

---

## 6. Política de etiquetas y versiones

| Regla | Fuente |
|---|---|
| Solo etiquetas **anotadas** (`git tag -a`), con mensaje. Prohibidas las etiquetas ligeras. | Chacon y Straub (2014), sección 2.6, p. 56 |
| Esquema: versionado semántico `vMAYOR.MENOR.PARCHE-etiqueta`. Ejemplos: `v0.1.0-baseline`, `v0.2.0-vertical-slice`, `v0.3.0-sprint2-cierre`. El esquema es una decisión del equipo; no está en la bibliografía de la unidad. | Regla del curso |
| **Qué se etiqueta:** el cierre de cada Sprint, cada entrega al docente y el MVP del Producto 2. La primera obligatoria es la de cierre del Sprint 2. | Regla del curso |
| **Quién etiqueta:** el integrante que integra el último pull request del Sprint. | Regla del curso |
| **Notas de la etiqueta** (en el mensaje `-m` o `-F`): capacidades nuevas, problemas conocidos y requisitos de plataforma. | SWEBOK KA 8, § 6.2, p. 8-14 |
| **Envío al servidor:** la etiqueta se envía con `git push origin <nombre-de-la-etiqueta>` (o `git push origin --follow-tags`). Un `git push` común no la transfiere. | Chacon y Straub (2014), sección 2.6, pp. 58-59 |
| Una etiqueta que no está en el servidor no cuenta como evidencia. Se comprueba con `git ls-remote --tags origin`. | Regla del curso |
| **Etiqueta del Producto 2:** `producto-2`, nombre fijado por el curso (protocolo de entrega del producto de unidad), por eso no sigue el esquema `vMAYOR.MENOR.PARCHE`. La crea quien consolida la entrega (Oscar), sobre el commit de corte, con las notas de `docs/notas-liberacion-v1.0.md`. | Regla del curso |

Ejemplo:

```
git tag -a v0.3.0-sprint2-cierre -m "Cierre del Sprint 2. Capacidades: ... Problemas conocidos: ... Requisitos: Node.js y MySQL"
git push origin v0.3.0-sprint2-cierre
```

---

## 7. Revisión e integración (el tronco sin red)

Desde la Semana 15 el repositorio cuenta con integración continua mediante GitHub Actions. El flujo se ejecuta automáticamente al abrir o actualizar un pull request dirigido a `main` y al hacer push a `main`. Instala las dependencias, ejecuta la suite completa y valida el contrato OpenAPI. También se mantiene el análisis estático de SonarQube Cloud. Estas verificaciones automatizadas complementan, pero no reemplazan, la revisión ni el control de comportamiento. Regla del curso:

* Todo cambio entra al tronco por un pull request.
* El pull request lo aprueba un integrante **distinto del autor**. El autor no aprueba ni integra el suyo. El revisor responde en menos de 24 horas.
* Antes de integrar se comprueba que las verificaciones de GitHub Actions hayan finalizado correctamente. El resultado se revisa en la pestaña Actions y en los controles del pull request.
* Antes de integrar se ejecuta también el control de comportamiento (sección 2) y **su resultado se anota en el pull request**, antes y después.
* El pull request enlaza el elemento del tablero.
* Los ajustes de GitHub deben lograr tres efectos: que nadie integre al tronco sin pull request; que el pull request necesite la aprobación de otro integrante; y que nadie pueda reescribir ni borrar el historial del tronco.
* La integración la realiza el revisor que aprobó el pull request, mediante *merge commit* y sin *squash*. Después se elimina la rama de tema.

---

## 8. Política de dependencias

| Regla | Fuente |
|---|---|
| El archivo donde npm declara las dependencias (`src/package.json`) y su archivo de bloqueo van en el control de versiones. | SWEBOK KA 4, § 2.4 (monitoreo de lo que entra) |
| Cada dependencia se declara con **versión fija**, sin rangos (`^` ni `~`). Las que hoy usan rangos se fijan en un pull request propio. Para fijarlas se sigue la documentación oficial de npm. | SWEBOK KA 4, § 2.4 (propagación de defectos o vulnerabilidades) |
| Una dependencia nueva entra **solo por pull request** que responde tres preguntas: (1) para qué se necesita y qué se reutiliza con ella, (2) cuál es su licencia, (3) quién la mantiene. | Regla del curso, con apoyo en SWEBOK KA 4, § 2.4 |
| Las dependencias que no se necesitan se retiran. | SWEBOK KA 4, § 2.4 (evitar las innecesarias) |

---

## 9. Qué se verifica, quién y cómo

| Política | Qué se verifica | Quién | Evidencia |
|---|---|---|---|
| Ramas | Ramas abiertas ≤ 5; vida de cada rama integrada ≤ 24 horas; ningún push directo al tronco | Quien integra | Lista de ramas del repositorio y panel de la Semana 4 |
| Commits | Primera línea ≤ 50 caracteres, en imperativo, con `(#issue)` y cuerpo en los cambios que lo requieren | El revisor | Historial del repositorio |
| Revisión e integración | Cada pull request integrado tiene un revisor distinto del autor, las verificaciones automatizadas pasan y el control de comportamiento está anotado | Quien integra | Cada pull request |
| Integración continua | El flujo se ejecuta en pull requests dirigidos a `main` y en push a `main`; instala dependencias, ejecuta `npm test` y valida el contrato OpenAPI | GitHub Actions; el revisor comprueba el resultado | Pestaña Actions y controles del pull request |
| Contrato OpenAPI | El documento OpenAPI supera la validación de Redocly CLI | GitHub Actions; el revisor comprueba el resultado | Salida del paso de validación en Actions |
| Análisis estático | El código supera el análisis configurado en SonarQube Cloud | SonarQube Cloud; el revisor comprueba el resultado | Resultado del análisis en SonarQube Cloud |
| Etiquetas | Etiqueta anotada, con notas y presente en el servidor | Quien integra | `git ls-remote --tags origin` |
| Dependencias | Versión fijada y las tres preguntas respondidas | El revisor | `package.json` y el pull request |
| Fallo en el tronco | Si la CI falla en `main`, se prioriza corregir el problema y restaurar el estado verde antes de integrar nuevos cambios | Quien integra el cambio causante y el equipo | Historial de Actions y pull request correctivo |
| Pruebas inestables | Las pruebas intermitentes se investigan y corrigen; no se omiten ni se eliminan para conseguir que la suite pase | Autor del cambio y revisor | Pull request correctivo |
---
## 10. Política de pruebas

| Elemento | Decisión del equipo | Fuente |
| --- | --- | --- |
| Marco y herramienta | Jest 29.7.0 con cobertura integrada. Suite unitaria: `npx jest tests/unit` desde `src/`. Cobertura: `npx jest tests/unit --coverage --collectCoverageFrom="src/**/*.js"` | Documentación oficial de Jest |
| Dónde viven las pruebas | Pruebas unitarias en `src/tests/unit/`, un archivo por módulo (`NombreModulo.test.js`). Las pruebas de contrato viven en `src/tests/contrato/`; las pruebas de integración se organizan en sus archivos `.test.js` correspondientes | Decisión del equipo |
| Pruebas en cada pull request | Todo pull request con lógica nueva del núcleo trae sus pruebas, escritas antes del código y vistas fallar | Regla del curso |
| Suite completa | `npm test` ejecuta la suite completa. Antes de las pruebas se ejecuta `db/seed.js`, que prepara la base de datos con los datos semilla | Decisión del equipo |
| Ejecución automatizada | GitHub Actions instala las dependencias con `npm ci` desde `src/` y ejecuta `npm test` automáticamente en pull requests dirigidos a `main` y en push a `main`. El entorno de CI utiliza Node.js 22 y un servicio MySQL 8 | Workflow de GitHub Actions |
| Validación del contrato OpenAPI | GitHub Actions ejecuta Redocly CLI 2.86.0 con `--extends minimal` sobre `docs/contratos/openapi 3.2.0.txt` | Workflow de GitHub Actions |
| Construcción | No hay un paso de compilación: el proyecto utiliza Node.js y no requiere compilación para ejecutar las pruebas | Decisión del equipo |
| Pruebas antes de integrar | Todas las pruebas deben pasar. Quien integra comprueba el resultado de GitHub Actions y anota el control de comportamiento en el pull request | Beck (2002), integración limpia |
| Pruebas comentadas o borradas | Prohibido comentar, saltar o borrar una prueba para que la suite pase | Beck (2002) |
| Aislamiento | Ninguna prueba unitaria usa la base de datos real: el repositorio se reemplaza con `jest.mock` | Martin (2008), F.I.R.S.T. |
| Quién lo verifica | El revisor del pull request | Decisión del equipo |
---
## 11. Política de manejo de errores

| Elemento | Regla del equipo | Fuente |
| --- | --- | --- |
| Cómo se comunica un error | Con una excepción, nunca con un código de retorno ni devolviendo `null` o `undefined`. Los errores del contrato OpenAPI usan `AppError` (código HTTP y `codigo`); los repositorios lanzan `Error` con la propiedad `codigo` y el servicio lo traduce | Martin (2008), cap. 7, pp. 104 y 110 |
| Qué contexto lleva el mensaje | Qué operación falló, con qué entrada (ids, canal, cantidad de ítems) y sobre qué dato. Nunca credenciales ni datos personales (teléfono, dirección) | Martin (2008), cap. 7, p. 107; SWEBOK KA 4, § 4.5 |
| Excepciones de bibliotecas externas (`mysql2`) | Se capturan en el repositorio o el servicio y se traducen (`PLATO_NO_ENCONTRADO` → 404) o se envuelven con la operación, conservando el original en `cause` | Martin (2008), cap. 7, p. 108 |
| Bloque de captura vacío | Prohibido. Todo `catch` traduce, envuelve, registra o vuelve a lanzar el error | SWEBOK KA 4, § 4.5, p. 4-11 |
| Error que falla al deshacer | Si un `rollback` también falla, su error se adjunta al original; nunca lo reemplaza | SWEBOK KA 4, § 4.5 (no esconder la excepción) |
| Qué se escribe al flujo de eventos | El error inesperado se registra una sola vez, en el controller, con `registroEventos.error(operacion, err, contexto)`: una línea JSON en la salida estándar | Wiggins (2017), factor XI; guía S14, apartado 5 |
| Funciones que no devuelven nulo | `PlatoRepository.buscarPorId` y `actualizarStock` lanzan `PLATO_NO_ENCONTRADO`; `calcularMontoTotal` lanza `PRECIO_INVALIDO`; `leerConfiguracionBD` y `leerPuertoHttp` lanzan si falta una variable | Martin (2008), cap. 7, pp. 110-111 |
| Cómo se corrige un error | Primero la prueba que fuerza el error (rojo), después la corrección (verde) | Martin (2008), cap. 7, pp. 105-106 |
| Quién lo verifica | El revisor del pull request | Decisión del equipo |

---
## 12. Política de configuración y secretos

| Elemento | Regla del equipo | Fuente |
| --- | --- | --- |
| Qué es configuración | Todo lo que cambia entre despliegues: `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` y `PORT`. El enrutamiento y el tamaño del pool son configuración interna y quedan en el código | Wiggins (2017), factor III |
| Dónde vive la plantilla | `src/.env.example`: solo nombres, significado, si es secreto y un ejemplo inofensivo. Nunca valores reales | Wiggins (2017), factor III; guía S14, apartado 3 |
| Cómo se lee | Solo `src/src/config/configuracion.js` lee `process.env`. Sin valores por defecto: si falta una variable, el proceso no arranca y el mensaje nombra la variable, nunca su valor | Wiggins (2017), factor III |
| Qué archivos locales no se versionan | `.env` y `.env.*` (excepto `.env.example`), en `src/.gitignore`; también quedan fuera de la imagen por `src/.dockerignore` | Wiggins (2017), factor III |
| Secretos en el repositorio o en la imagen | Prohibidos: ni en el código, ni en el historial, ni en la imagen. La imagen recibe la configuración al ejecutarse (`docker run --env-file`) | Guía S14, apartado 3; Wiggins (2017), factor V |
| Usuario de la base | Cada integrante usa un usuario propio para la aplicación (`intimar_app`), nunca `root` | Decisión del equipo |
| Qué se hace si un secreto entra | Se considera expuesto: se cambia en el servicio que lo emitió (`ALTER USER` en MySQL) y se deja constancia en el issue. Borrar el archivo no basta | Guía S14, apartado 3 (regla del secreto expuesto) |
| Quién lo verifica | El revisor del pull request aplica la prueba de fuego a cada cambio que toca configuración | Decisión del equipo |

---
## 13. Política de entrega

Extiende la política de integración continua (§ 10); no la reemplaza. Semana 16. Cada fila dice si es regla del curso o decisión del equipo.

| Elemento | Decisión del equipo | Carácter |
| --- | --- | --- |
| Entorno de destino y dónde está declarado | Entorno de verificación que el propio flujo levanta en cada despliegue: la imagen publicada y MySQL 8.0 como contenedor de servicio. Se declara en esta política; es una desviación frente a un entorno alojado y se declara también en el Producto 2. | Regla del curso: declararlo. Decide el equipo: el entorno |
| Evento que despliega | Solo el push a `main`. Un pull request no despliega. No hay ejecución manual (`workflow_dispatch`). | Regla del curso |
| Trabajos del flujo y su orden | `probar` (Construir y probar), `publicar` y `desplegar`, enlazados con la clave `needs`. | Regla del curso: el orden. Decide el equipo: los nombres |
| Etiqueta de la imagen | Identificador completo del commit del tronco. Paquete en GHCR: `ghcr.io/roonchr/is1-2026--inti_mar-`. | Regla del curso: la etiqueta. Decide el equipo: el paquete |
| Secretos que usa el pipeline | `CI_DB_PASSWORD`, `VERIF_DB_ROOT_PASSWORD` y `VERIF_DB_PASSWORD` (secretos del repositorio) y `GITHUB_TOKEN` (automático). Configuración no sensible: variables `VERIF_DB_NAME` y `VERIF_DB_USER`. Nunca se escribe su valor. | Regla del curso: secretos. Decide el equipo: cuántos y cómo se llaman |
| Permisos del GITHUB_TOKEN por trabajo | `probar`: contents read. `publicar`: contents read y packages write. `desplegar`: contents read y packages read. | Regla del curso: mínimos y por trabajo. Decide el equipo: la lista |
| Acciones de terceros | En los trabajos nuevos de entrega (`publicar` y `desplegar`), fijadas al SHA completo del commit con la versión en un comentario (`actions/checkout`; Docker se usa por línea de comandos). El trabajo existente `probar` (CI de la Semana 15) mantiene las etiquetas de versión mayor (`actions/checkout@v7` y `actions/setup-node@v7`). | Regla del curso: fijarlas en la entrega. Decide el equipo: la vía y mantener el CI existente |
| Aprobación previa al despliegue | No hay aprobación de despliegue. El control previo es la revisión del pull request por otro integrante. | Decide el equipo |
| Concurrencia | Grupo `despliegue-verificacion` con `cancel-in-progress: false`: un push que llega durante un despliegue espera; si llegan varios, la ejecución en espera más reciente reemplaza a la anterior en espera. | Regla del curso: un despliegue a la vez. Decide el equipo: la espera |
| Comprobaciones de la prueba de humo | `scripts/prueba-de-humo.sh` contra la instancia desplegada: GET /platos/12 responde 200; GET /platos/99999, 404; GET /platos/abc, 400; POST /pedidos con `src/pedido-prueba.json`, 201 con estado RECIBIDO_COCINA. | Regla del curso: sobre la instancia desplegada. Decide el equipo: cuáles |
| Reversión y quién la ejecuta | Revertir es una nueva ejecución del pipeline: un pull request con `git revert` del cambio causante, revisado por otro integrante, que recorre el flujo completo. Lo dispara quien integra ese PR. El registro del ensayo queda en la ejecución y en el informe. | Regla del curso: nueva ejecución. Decide el equipo: quién |
| Dónde se anotan los incidentes | `docs/incidentes.md`. El ensayo de reversión no es un incidente. | Regla del curso: debe haber un lugar. Decide el equipo: cuál |
| Ventana y muestra de las cuatro medidas | Ventana: desde el merge del PR que agregó `desplegar` hasta el corte de la entrega. Muestra: los despliegues del trabajo `desplegar` sobre `main` en esa ventana. El ensayo no cuenta. Rótulo: «(entorno de verificación)». | Regla del curso: ninguna cifra sin ventana ni muestra. Decide el equipo: la ventana |

**Referencias.** Beck, K. (2002). *Test-driven development: By example*. Addison-Wesley. Chacon, S., y Straub, B. (2014). *Pro Git* (2.ª ed.). Apress. Forsgren, N., Humble, J., y Kim, G. (2018). *Accelerate*. IT Revolution Press. IEEE Computer Society. (2024). *SWEBOK Guide v4.0*. Martin, R. C. (2008). *Clean code: A handbook of agile software craftsmanship*. Prentice Hall.
