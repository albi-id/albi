# React: tarjeta de resultado

**Pedido:** "Quiero ver cada partido en una tarjeta, y que se note quién ganó."

- Datos: `src/data/partidos.json` y `src/data/equipos.json`.
- Dónde: un componente nuevo `src/components/TarjetaPartido.tsx`, mostrado en `src/App.tsx`.
- Ejemplo a seguir: `src/components/ListaEquipos.tsx` y su test.
- E2E: en `e2e/`.

El pedido está incompleto a propósito: descubrí qué falta decidir.

Probar a mano: `npm run dev`

## Tarjetas de resultado

Cada partido muestra fecha, equipos y resultado; destaca al ganador con la etiqueta “Ganador” y marca los encuentros sin goles como “Pendiente”.
Probar a mano: ejecutar `npm run dev` y abrir la portada; verificar partidos ganados, empatados y pendientes.
Pruebas: `npm test` y `npm run e2e`.
