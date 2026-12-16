# Revision de tarjetas-resultado

- HU-1 cumplida parcialmente: CA-1 cumple (`App.test.tsx`: 1 test pasa); CA-2 no cumple por test contradictorio (`App.test.tsx`: exige `<strong>` en ambos empatados aunque la spec prohíbe resaltarlos, y falla); CA-3 cumple (`App.test.tsx`: 1 test pasa); CA-4 cumple (`App.test.tsx`: 1 test pasa). E2E HU-1 pasa en `e2e/tarjetas-resultado.spec.ts`.
- T3 antes de E2E: no verificable; el E2E y la marca de T3 aparecen juntos en el commit `b5db756`, sin orden demostrable.
- Tareas sin marcar: T2 (no se verifico la suite) y T4 (queda pendiente segun tasks.md), aunque la E2E fue ejecutada ahora y paso.
- Casos borde sin test directo: ganador visitante, empate sin etiqueta/resaltado y partido con solo un lado de goles nulo.
- Posible test mal definido: las lineas 27-28 de `App.test.tsx` buscan `<strong>` en los equipos empatados; contradice CA-2; no modificar test sin pedido.
- Codigo solo para test: no se hallo.
- Fuera de alcance: el archivo raiz `cls` fue agregado al commit verde con una salida `git diff`; no pertenece al modulo ni a la tarea.
## Comentarios para la clase
- El pedido de react no decía qué hacer con empates ni con partidos sin jugar, y lo definí en el grill.
- El README pide E2E en e2e/, y el estándar nombra los archivos <tema>.spec.ts.
- Usé Copilot sin los agentes de .claude, así que armé el flujo en un solo prompt.
- En PowerShell hubo que usar npm.cmd y npx.cmd por la política de scripts.