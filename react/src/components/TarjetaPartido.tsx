import type { Equipo, Partido } from '../types'

type Props = { partido: Partido; equipos: Equipo[] }

export function TarjetaPartido({ partido, equipos }: Props) {
  const nombreLocal = equipos.find((equipo) => equipo.id === partido.local)?.nombre ?? partido.local
  const nombreVisitante = equipos.find((equipo) => equipo.id === partido.visitante)?.nombre ?? partido.visitante
  const estaPendiente = partido.golesLocal === null || partido.golesVisitante === null
  const ganaLocal = !estaPendiente && partido.golesLocal > partido.golesVisitante
  const ganaVisitante = !estaPendiente && partido.golesVisitante > partido.golesLocal

  return (
    <article>
      <h2>Fecha {partido.fecha}</h2>
      <p>{ganaLocal ? <strong>{nombreLocal} <span>Ganador</span></strong> : nombreLocal}</p>
      <p>{ganaVisitante ? <strong>{nombreVisitante} <span>Ganador</span></strong> : nombreVisitante}</p>
      {estaPendiente ? <p>Pendiente</p> : <p>{partido.golesLocal} - {partido.golesVisitante}</p>}
    </article>
  )
}
