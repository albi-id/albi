[1mdiff --git a/react/src/App.tsx b/react/src/App.tsx[m
[1mindex b2a4e06..0a2ec60 100644[m
[1m--- a/react/src/App.tsx[m
[1m+++ b/react/src/App.tsx[m
[36m@@ -1,11 +1,16 @@[m
 import { ListaEquipos } from './components/ListaEquipos'[m
[32m+[m[32mimport { TarjetaPartido } from './components/TarjetaPartido'[m
 import equipos from './data/equipos.json'[m
[32m+[m[32mimport partidos from './data/partidos.json'[m
 [m
 export function App() {[m
   return ([m
     <main>[m
       <h1>Liga Correntina</h1>[m
       <ListaEquipos equipos={equipos} />[m
[32m+[m[32m      {partidos.map((partido) => ([m
[32m+[m[32m        <TarjetaPartido key={partido.id} partido={partido} equipos={equipos} />[m
[32m+[m[32m      ))}[m
     </main>[m
   )[m
 }[m
