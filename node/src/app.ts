import express from 'express'
import equipos from './data/equipos.json' with { type: 'json' }
import partidos from './data/partidos.json' with { type: 'json' }

type Partido = (typeof partidos)[number]
type ResultadoNuevo = {
  fecha: number
  local: string
  visitante: string
  golesLocal: number
  golesVisitante: number
}

export const app = express()
app.use(express.json())

// Partidos en memoria: se reinician al reiniciar el servidor.
export const fixture: Partido[] = [...partidos]

const esResultadoValido = (body: unknown): body is ResultadoNuevo => {
  if (typeof body !== 'object' || body === null) return false
  const resultado = body as Record<string, unknown>
  return typeof resultado.fecha === 'number'
    && Number.isInteger(resultado.fecha)
    && typeof resultado.local === 'string'
    && typeof resultado.visitante === 'string'
    && typeof resultado.golesLocal === 'number'
    && Number.isInteger(resultado.golesLocal)
    && resultado.golesLocal >= 0
    && typeof resultado.golesVisitante === 'number'
    && Number.isInteger(resultado.golesVisitante)
    && resultado.golesVisitante >= 0
}

const sonEquiposValidos = ({ local, visitante }: ResultadoNuevo) =>
  local !== visitante
  && equipos.some((equipo) => equipo.id === local)
  && equipos.some((equipo) => equipo.id === visitante)

const obtenerSiguienteId = () => Math.max(0, ...fixture.map(({ id }) => id)) + 1

app.get('/equipos', (_req, res) => {
  res.json(equipos)
})

app.post('/partidos', (req, res) => {
  const body: unknown = req.body
  if (!esResultadoValido(body) || !sonEquiposValidos(body)) {
    return res.status(400).json({ error: 'Datos del partido inválidos' })
  }
  const partido = {
    id: obtenerSiguienteId(),
    fecha: body.fecha,
    local: body.local,
    visitante: body.visitante,
    golesLocal: body.golesLocal,
    golesVisitante: body.golesVisitante,
  }
  fixture.push(partido)
  return res.status(201).json(partido)
})

app.get('/equipos/:id/partidos', (req, res) => {
  const equipoId = req.params.id
  if (!equipos.some((equipo) => equipo.id === equipoId)) {
    return res.status(404).json({ error: 'Equipo no encontrado', campo: 'id' })
  }
  const partidosEquipo = fixture
    .filter(({ local, visitante }) => local === equipoId || visitante === equipoId)
    .sort((partidoA, partidoB) => partidoA.fecha - partidoB.fecha || partidoA.id - partidoB.id)
  return res.json(partidosEquipo)
})
