# Plan: Tarjetas de resultado

**Módulo:** react
**Spec:** `spec.md`

## Archivo de código
- `src/components/TarjetaPartido.tsx` y `src/App.tsx`

## Enfoque
Renderizar tarjetas desde los JSON existentes en `App.tsx` y resolver nombres por ID en el componente.
Mostrar marcador, estado pendiente o etiqueta de ganador según los goles; no resaltar empates.
Mantener el orden de los datos.

## Estándares que aplican
- Componente funcional, nombres en español, tipos estrictos y listas con `key` estable.
- Un test por criterio; una prueba E2E para HU-1.

## Riesgos y casos borde
- Empates y partidos con goles `null`; los datos actuales incluyen ambos.
