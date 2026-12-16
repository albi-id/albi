# Plan: Resultados y consulta de partidos

**Módulo:** node
**Spec:** `spec.md`

## Archivo de código
- `src/app.ts`

## Enfoque
- Implementar ambos endpoints en `app.ts` y reutilizar el fixture en memoria.
- Validar el POST antes de mutar el fixture.
- Generar el ID desde el máximo existente y permitir registros repetidos.
- Filtrar por ambos lados y ordenar las coincidencias en el GET.

## Estándares que aplican
- Respuestas JSON y status 200, 400 y 404.
- TypeScript estricto, funciones de hasta 20 líneas y handlers de hasta 12.
- Un archivo de código y pruebas identificadas por criterio.

## Riesgos y casos borde
- El fixture contiene partidos futuros con goles `null`; el GET los conserva.
- Desempatar fechas por ID ascendente.