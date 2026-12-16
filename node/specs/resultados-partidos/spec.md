# Resultados y consulta de partidos

**Módulo:** node
**Estado:** implementada

## Problema
La API permite consultar equipos, pero no cargar resultados ni consultar los partidos de un equipo.

## Decisiones
- `POST /partidos` requiere fecha entera, equipos y goles enteros; los goles son >= 0. Los equipos deben existir y ser distintos.
- El servidor ignora un `id` recibido y asigna max(id existente) + 1. Se permiten duplicados y los datos quedan en memoria.
- `GET /equipos/{id}/partidos` incluye partidos de local y visitante, incluso los existentes con goles `null`; ordena por fecha e id ascendente.
- Equipo existente sin partidos: `200 []`. Equipo desconocido: `404`. POST inválido: `400`.

## Historias de usuario
| ID | Como | Quiero | Para |
|---|---|---|---|
| HU-1 | organizador | cargar un resultado | registrar el partido |
| HU-2 | seguidor | consultar partidos de un equipo | ver su calendario y resultados |

## Criterios de aceptación
| ID | Historia | Dado | Cuando | Entonces |
|---|---|---|---|---|
| CA-1 | HU-1 | el resultado camba-cua 2 - river 1 en la fecha 4 | se envía por POST | responde 201 con el partido y un `id` igual al máximo existente + 1; enviarlo otra vez crea otro partido con otro id |
| CA-2 | HU-1 | datos incompletos o inválidos | se envía por POST | responde 400; goles requeridos, enteros y no negativos; equipos existentes y distintos |
| CA-3 | HU-2 | un equipo existente | se consultan sus partidos | incluye todos, también goles `null`, ordenados por fecha e ID; sin partidos devuelve `[]` |
| CA-4 | HU-2 | un equipo desconocido | se consultan sus partidos | responde 404 |

## Fuera de alcance
Crear equipos, persistencia, autenticación, edición/borrado, otros endpoints, partidos nuevos sin goles, tabla, paginación, filtros y detección de duplicados.