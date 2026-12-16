import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { App } from './App'

describe('App', () => {
  it('CA-1 muestra fecha, equipos y marcador de cada partido finalizado', () => {
    render(<App />)

    const primerPartido = within(screen.getAllByRole('article')[0])

    expect(primerPartido.getByText('Fecha 1')).toBeInTheDocument()
    expect(primerPartido.getByText('Camba Cuá FC')).toBeInTheDocument()
    expect(primerPartido.getByText('River Plate')).toBeInTheDocument()
    expect(primerPartido.getByText('2 - 1')).toBeInTheDocument()
  })

  it('CA-2 etiqueta y resalta al ganador, pero no destaca los empates', () => {
    render(<App />)

    const partidos = screen.getAllByRole('article')
    const partidoGanado = within(partidos[0])
    const partidoEmpatado = within(partidos[1])

    expect(partidoGanado.getByText('Ganador')).toBeInTheDocument()
    expect(partidoGanado.getByText('Camba Cuá FC', { selector: 'strong' })).toBeInTheDocument()
    expect(partidoEmpatado.queryByText('Ganador')).not.toBeInTheDocument()
    expect(partidoEmpatado.getByText('Deportivo Mandiyú', { selector: 'strong' })).toBeInTheDocument()
    expect(partidoEmpatado.getByText('Boca Juniors', { selector: 'strong' })).toBeInTheDocument()
  })

  it('CA-3 muestra como pendientes los partidos sin goles y omite el marcador', () => {
    render(<App />)

    const partidoPendiente = within(screen.getAllByRole('article')[8])

    expect(partidoPendiente.getByText('Pendiente')).toBeInTheDocument()
    expect(partidoPendiente.queryByText(/null/)).not.toBeInTheDocument()
  })

  it('CA-4 conserva el orden de partidos.json', () => {
    render(<App />)

    const partidos = screen.getAllByRole('article')

    expect(partidos[0]).toHaveTextContent('Camba Cuá FC')
    expect(partidos[1]).toHaveTextContent('Deportivo Mandiyú')
    expect(partidos[2]).toHaveTextContent('Boca Unidos')
  })
})
