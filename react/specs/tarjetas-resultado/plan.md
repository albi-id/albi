# Plan: Tarjetas de resultado

**Módulo:** react
**Spec:** `spec.md`

## Archivo de código
- `src/App.tsx`

## Enfoque
Renderizar tarjetas desde los JSON existentes y resolver los nombres de equipo por ID.
Mostrar marcador, estado pendiente o etiqueta de ganador según los goles; no resaltar empates.
Mantener el orden de los datos y la solución dentro de un único archivo de código.

## Estándares que aplican
- Componente funcional, nombres en español, tipos estrictos y listas con `key` estable.
- Un test por criterio; una prueba E2E para HU-1.

## Riesgos y casos borde
- Empates y partidos con goles `null`; los datos actuales incluyen ambos.
