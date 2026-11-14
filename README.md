## INTI MAR

**Equipo — Ingeniería de Software I (IS1-2026), UNJBG**

## Qué es

**INTI MAR** es un sistema web para ayudar a organizar y controlar las actividades de un restaurante cevichería. Está dirigido al personal del restaurante y busca facilitar la gestión de pedidos, mesas, inventario y ventas desde un solo sistema.

El sistema permitirá gestionar:

* El menú y los productos.
* Los pedidos de los clientes.
* Las mesas y pedidos realizados en el salón.
* Los pedidos por delivery.
* El inventario de pescados, mariscos e ingredientes.
* Los pagos.
* Los reportes de ventas.

El proyecto parte de un sistema anterior y adapta su estructura a las necesidades de una cevichería. Se consideran actividades como la atención de mesas, preparación de pedidos, control de ingredientes y los roles de mozo, cocina, caja y administración.

## Paquete heredado

INTI MAR toma como base el Software Architecture Document (SAD) y el contrato OpenAPI del proyecto TechStyle Store SCE, desarrollado anteriormente en el curso de Diseño de Sistemas (DS-2026) de la UNJBG, perteneciente al equipo INTI MAR.

Del proyecto anterior se reutilizan algunas ideas y estructuras, como:

* La organización general del sistema.
* La arquitectura de tipo monolito modular.
* La organización del dominio.
* Los patrones de diseño Strategy y Facade.
* El uso de OpenAPI para definir la comunicación entre frontend y backend.
* La estructura tecnológica basada en React, Node.js + Express y PostgreSQL.

Estas partes se adaptarán al nuevo sistema INTI MAR, cambiando el enfoque de una tienda de indumentaria a una cevichería. Por ello, el proyecto trabajará con elementos como mesas, pedidos, menú, cocina e ingredientes.

La línea base heredada ha sido identificada mediante el tag `linea-base-heredada` en el repositorio.

## Cómo se levanta

Desde la raíz del repositorio:

```
cd src
npm install
npm test
```

## Cómo contribuir

Lee la [guía de contribución](docs/CONTRIBUTING.md) antes de abrir un pull request.

## Integrantes

* Ronald Choquehuanca Rafael — Código: `2024-119019` — Rol: Administración del repositorio
* Danny Yair Luque Pari — Código: `2024-119013` — Rol: Coordinador
* Stip Leonel Yordy Corimaya Chura — Código: `2024-119032` — Rol: Coordinación
* Luciano Fabricio Velez Miranda — Código: `2024-119025` — Rol: Custodia del contrato OpenAPI
* Oscar Alejandro Ticona Fernandez — Código: `2024-119064` — Rol: Consolidacion de entregables
