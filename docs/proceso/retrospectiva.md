# ACTA DE SPRINT RETROSPECTIVE DEL SPRINT 1

## 1. Datos de la retrospectiva

- **Equipo:** INTI MAR
- **Sprint:** Sprint 1 Rebanada Vertical: MVP Endpoint de Pedidos
- **Fecha de medición:** 23/09/2026
- **Fecha de elaboración del acta:** 24/09/2026
- **Participantes:** Ronald Choquehuanca Rafael, Danny Yair Luque Pari, Stip Leonel Yordy Corimaya Chura, Luciano Fabricio Vélez Miranda y Oscar Alejandro Ticona Fernandez.

## 2. Objetivo

La retrospectiva tiene como finalidad identificar hechos observables
del flujo de trabajo, analizar las principales fricciones detectadas
durante el Sprint 1 y establecer acciones concretas de mejora para la
siguiente etapa del proyecto.

Las observaciones se registran a partir de eventos verificables del
repositorio y del tablero de GitHub Projects.

## 3. Registro de Fricciones

### F1. Definición de Terminado

- **Evento y fecha:** El 03/09 el PR #18 se fusionó a `main` con "No reviews",
  0 comentarios, sin descripción y 0 checks. El Issue registraba previamente
  que estaba pendiente la revisión de un par antes del merge. Posteriormente,
  el 22/09, el Issue fue movido de In review a Ready y luego a In progress.
- **Observador:** Luque Pari, Danny Yair.
- **Categoría:** Definición de Terminado.
- **Acción de mejora:** Ningún PR se fusionará sin la aprobación de un
  integrante distinto del autor y sin descripción técnica. Un Issue
  contenedor no se cerrará hasta que todos sus sub-issues estén cerrados.
- **Responsable:** Luque Pari, Danny Yair.
- **Entrada:** Segunda mitad del Sprint 1.

### F2. Interacciones

- **Evento y fecha:** El 22/09 LVelezm agregó y retiró el Issue #21 como
  sub-issue de #16. El 23/09 ROONCHR agregó seis sub-issues a #16 sin un
  comentario que explicara el cambio.
- **Observador:** Vélez Miranda, Luciano Fabricio.
- **Categoría:** Interacciones.
- **Acción de mejora:** Todo cambio de sub-issues en un Issue contenedor
  deberá comunicarse mediante un comentario en dicho Issue.
- **Responsable:** Vélez Miranda, Luciano Fabricio.
- **Entrada:** Segunda mitad del Sprint 1.

### F3. Procesos

- **Evento y fecha:** El 23/09 el tablero mostraba los Issues #14 y #15
  en In review mientras el Issue contenedor ya figuraba cerrado. Además,
  #16 y #24 no tenían Estimate registrado.
- **Observador:** Ticona Fernández, Oscar Alejandro.
- **Categoría:** Procesos.
- **Acción de mejora:** Estimar #16 y #24 o declarar que no forman parte
  del Sprint, y actualizar los estados de #14 y #15 conforme a la DoD.
- **Responsable:** Ticona Fernández, Oscar Alejandro.
- **Entrada:** Segunda mitad del Sprint 1.

### F4. Herramientas

- **Evento y fecha:** El 23/09 el resumen de SonarCloud indicaba que el
  análisis de cobertura no estaba configurado. Sin embargo, el Issue #16
  registraba cuatro pruebas de integración pasando.
- **Observador:** Choquehuanca Rafael, Ronald.
- **Categoría:** Herramientas.
- **Acción de mejora:** Configurar el análisis de cobertura en SonarCloud
  y registrar el porcentaje base obtenido.
- **Responsable:** Choquehuanca Rafael, Ronald.
- **Entrada:** Sprint 2.

### F5. Procesos

- **Evento y fecha:** El 22/09 el commit `fcb4f1f`, correspondiente a la
  actualización del README de miembros, ingresó directamente a `main`,
  sin Pull Request, sin tipo y sin número de Issue.
- **Observador:** Corimaya Chura, Stip Leonel Yordy.
- **Categoría:** Procesos.
- **Acción de mejora:** Prohibir el push directo a `main`. Todo cambio
  deberá ingresar mediante Pull Request y utilizar el formato
  `tipo(alcance): descripción (#N)`.
- **Responsable:** Corimaya Chura, Stip Leonel Yordy.
- **Entrada:** Segunda mitad del Sprint 1.

## 4. Acciones de mejora priorizadas

| Prioridad | Acción | Responsable | Entrada |
|---|---|---|---|
| Alta | Exigir revisión por un par antes del merge y reforzar la DoD. | Danny Yair Luque Pari | Segunda mitad del Sprint 1 |
| Alta | Prohibir push directo a `main` y exigir PR trazable. | Stip Leonel Yordy Corimaya Chura | Segunda mitad del Sprint 1 |
| Alta | Configurar cobertura de pruebas en SonarCloud. | Ronald Choquehuanca Rafael | Sprint 2 |
| Media | Formalizar la comunicación de cambios en sub-issues. | Luciano Fabricio Vélez Miranda | Segunda mitad del Sprint 1 |
| Media | Regularizar estimaciones y estados del tablero. | Oscar Alejandro Ticona Fernandez | Segunda mitad del Sprint 1 |

## 5. Compromisos para el siguiente Sprint

1. Ningún Pull Request será integrado a `main` sin revisión de un par.
2. Los cambios deberán ingresar mediante Pull Request.
3. Los Issues deberán mantener su Estimate actualizado.
4. Los cambios de estructura entre Issues y sub-issues deberán quedar
   documentados mediante comentarios.
5. La cobertura de pruebas será configurada y registrada en SonarCloud.

## 6. Declaración de fuente

La retrospectiva se utiliza como mecanismo para inspeccionar el proceso
de trabajo e identificar acciones de mejora. La estructura del acta y
las acciones registradas corresponden al trabajo realizado por el equipo
INTI MAR.

La retrospectiva considera los elementos establecidos en la Guía de
Scrum 2020 para la inspección del Sprint y la identificación de mejoras.
