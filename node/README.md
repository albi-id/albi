# Node: resultados y partidos

La API permite cargar resultados con `POST /partidos` y consultar los partidos de un equipo con `GET /equipos/{id}/partidos`. Los datos se guardan en memoria.

El POST requiere fecha entera, equipos existentes y distintos, y goles enteros no negativos. El servidor asigna el ID; los envíos repetidos crean partidos independientes. Devuelve `400` ante datos inválidos.

La consulta incluye al equipo como local o visitante, conserva partidos preexistentes sin goles y ordena por fecha e ID ascendente. Devuelve `200 []` si el equipo existe pero no tiene partidos, y `404` si no existe.

## Probar

- Unitarios: `npm test`
- E2E: `npm run e2e`
- Manual: `npm run dev` (puerto 3000), enviar un POST con fecha, local, visitante y goles; luego consultar `/equipos/camba-cua/partidos`.
