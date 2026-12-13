# Registro de incidentes

Lugar declarado en la política de entrega de la guía de contribución
(`docs/CONTRIBUTING.md`, «Dónde se anotan los incidentes»). Semana 16.

## Qué se registra

- Todo cambio que degrade el servicio en el entorno de destino, aunque se
  haya hecho fuera del pipeline (por ejemplo, un despliegue a mano).
- Todo despliegue del pipeline sobre `main` cuya prueba de humo falló.
- El ensayo de reversión **no** es un incidente y no se anota aquí: su
  registro queda en la ejecución del pipeline y en el informe.

Fundamento: «La gestión de incidentes es el proceso de registrar, priorizar
y evaluar el impacto [...] de los incidentes de software» (IEEE Computer
Society, 2024, KA 6, § 4.1, p. 6-11).

## Cómo se registra

- El mismo día en que se detecta, por pull request revisado por otro
  integrante.
- Horas en formato `AAAA-MM-DD HH:MM` (hora de Perú, UTC-5), leídas de la
  ejecución del pipeline, nunca de memoria.
- Detección: hora en que terminó en rojo el paso que lo mostró (o en que
  alguien lo vio, con su evidencia).
- Restauración: hora en que la prueba de humo volvió a verde sobre la
  imagen restaurada. De ahí sale el tiempo de restauración del servicio.

## Incidentes

| N.º | Detectado | Cómo se detectó (ejecución) | Qué cambió (PR, commit, imagen) | Impacto | Restaurado (ejecución con humo en verde) | Minutos hasta restaurar | Causa | Acción para que no se repita | Registró |
|---|---|---|---|---|---|---|---|---|---|

Revisadas 6 ejecuciones del trabajo desplegar sobre main (#48, #50, #52, #56, #58 y #62), desde el merge del PR #134 (2026-12-12 01:23) hasta la ejecución del corte, #62 (2026-12-12 16:37, commit ef25c76): 0 incidentes de despliegue. Las ejecuciones #50 y #52 son el ensayo de reversión y no se cuentan. Las #56, #58 y #62 salieron en verde con la prueba de humo en success.

Constancia: los intentos 1 a 3 de la ejecución #48 fallaron en «Publicar imagen» (01:24, 07:59 y 08:02) con «error from registry: permission_denied: write_package», porque el CI no tenía permiso de escritura sobre el paquete en GHCR. «Desplegar» no corrió y ningún cambio llegó al entorno de destino. Ronald concedió el permiso y el intento 4 desplegó en verde a las 08:09, con la prueba de humo en success. No se cuenta como incidente.