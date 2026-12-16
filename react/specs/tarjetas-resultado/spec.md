# Tarjetas de resultado

**Módulo:** react
**Estado:** aprobada

## Problema
La pantalla no muestra los partidos ni permite distinguir resultados ganados, empatados o pendientes.

## Decisiones
- Mostrar fecha, nombres y marcador; buscar nombres por ID y respetar el orden de `partidos.json`.
- Mostrar “Ganador” y resaltar al vencedor; empate sin etiqueta ni resaltado. Sin goles: “Pendiente”, sin marcador.
- Supuesto por el límite de un archivo de código: declarar `TarjetaPartido` en `App.tsx`, sin crear el archivo indicado en el README.

## Historias de usuario
| ID | Como | Quiero | Para |
|---|---|---|---|
| HU-1 | hincha | ver cada partido en una tarjeta | identificar rápidamente su resultado |

## Criterios de aceptación
| ID | Historia | Dado | Cuando | Entonces |
|---|---|---|---|---|
| CA-1 | HU-1 | partidos finalizados | se muestra la lista | cada tarjeta muestra fecha, equipos y marcador |
| CA-2 | HU-1 | partidos ganados o empatados | se muestra el resultado | solo el vencedor lleva “Ganador” y resaltado |
| CA-3 | HU-1 | partido sin goles | se muestra la lista | aparece “Pendiente” y no un marcador |
| CA-4 | HU-1 | partidos en `partidos.json` | se muestran las tarjetas | conservan el orden del archivo |

## Fuera de alcance
- Filtros, clasificación, estadísticas y edición de partidos.
