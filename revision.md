# Revisión node
- **HU-1 cumplida:** CA-1 cumple y pasa `tests/partidos.test.ts` (test `CA-1`). Cubre ID maximo+1, ignorar `id` recibido y duplicados.
- **HU-1 cumplida:** CA-2 cumple y pasa `tests/partidos.test.ts` (test `CA-2`). Cubre incompletos, fecha/goles no enteros, goles negativos, equipos inexistentes/distintos; la implementacion devuelve 400.
- **HU-2 cumplida:** CA-3 cumple y pasa `tests/partidos.test.ts` (test `CA-3`) y el E2E `HU-2` en `e2e/equipos.e2e.test.ts`. Cubre local/visitante, goles `null`, desempate por fecha/ID y lista vacia.
- **HU-2 cumplida:** CA-4 cumple y pasa `tests/partidos.test.ts` (test `CA-4`) con JSON 404.
- **T3 y T4:** T3 aparece marcado en el mismo commit final que T4; no hay evidencia de una aprobacion humana separada ni prueba de que T3 quedara marcado antes de escribir los E2E (`4f2af95`). No cumple la secuencia verificable.
- **Tareas:** T1-T5 estan marcadas. T5 cumple README, estado `implementada` y cierre; no quedan tareas sin marcar en `tasks.md`.
- **Casos borde sin test:** faltan verificar entrada `golesLocal` negativa/ausente y `golesVisitante` decimal/ausente; fecha con tipo no entero ya cubre decimal pero no faltante/tipo; tambien que un POST invalido no mute el fixture y que el fixture vacio genere ID 1.
- **Codigo solo para tests:** no hay una funcion o endpoint exclusivo de prueba. `fixture` se exporta y es mutable para reiniciar memoria en unitarios/E2E, pero es ademas el estado real de la API.
- **Fuerza fuera de alcance:** no hay cambios fuera de `node/` ni fuera de los archivos relacionados a esta spec. Validacion ejecutada: `npm test` 5/5 y `npm run e2e` 3/3.
## Comentarios para la clase
- El README de node pide un solo E2E, pero el flujo sdd-mini pide uno por historia.
- El README manda los endpoints en src/app.ts, pero el estándar de node habla de <recurso>.routes.ts.
- El límite de handler (12 en mi estándar) y el de función (20 en general.md) no dicen cuál manda.
- Usé Copilot sin los agentes de .claude, así que armé el flujo en un solo prompt.
- La terminal del agente no mostró la salida de npm test, y en PowerShell hubo que usar npm.cmd.
# Revisión react
# Tarjetas de resultado

**Módulo:** react
**Estado:** implementada

## Problema
La pantalla no muestra los partidos ni permite distinguir resultados ganados, empatados o pendientes.

## Decisiones
- Mostrar fecha, nombres y marcador; buscar nombres por ID y respetar el orden de `partidos.json`.
- Mostrar “Ganador” y resaltar al vencedor; empate sin etiqueta ni resaltado. Sin goles: “Pendiente”, sin marcador.
- `TarjetaPartido` se implementa en `src/components/TarjetaPartido.tsx` y se muestra desde `App.tsx`.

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
