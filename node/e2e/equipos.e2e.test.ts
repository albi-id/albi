import type { AddressInfo } from 'node:net'
import type { Server } from 'node:http'
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import { app, fixture } from '../src/app.js'

let server: Server
let url: string
const estadoInicial = fixture.map((partido) => ({ ...partido }))

const restaurarFixture = () => {
  fixture.splice(0, fixture.length, ...estadoInicial.map((partido) => ({ ...partido })))
}

beforeAll(async () => {
  await new Promise<void>((listo) => {
    server = app.listen(0, () => listo())
  })
  url = `http://localhost:${(server.address() as AddressInfo).port}`
})

beforeEach(restaurarFixture)
afterEach(restaurarFixture)

afterAll(() => {
  server.close()
})

describe('E2E: servidor levantado', () => {
  it('responde la lista de equipos por HTTP', async () => {
    const res = await fetch(`${url}/equipos`)

    expect(res.status).toBe(200)
    expect(await res.json()).toContainEqual({ id: 'boca-unidos', nombre: 'Boca Unidos' })
  })

  it('HU-1 carga un resultado y asigna un ID único ante envíos repetidos', async () => {
    const siguienteId = Math.max(...estadoInicial.map(({ id }) => id)) + 1
    const resultado = {
      fecha: 4,
      local: 'camba-cua',
      visitante: 'river',
      golesLocal: 2,
      golesVisitante: 1,
    }
    const opciones = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(resultado),
    }

    const primero = await fetch(`${url}/partidos`, opciones)
    const partidoPrimero = await primero.json()
    const segundo = await fetch(`${url}/partidos`, opciones)
    const partidoSegundo = await segundo.json()

    expect(primero.status).toBe(201)
    expect(partidoPrimero).toMatchObject({ ...resultado, id: siguienteId })
    expect(segundo.status).toBe(201)
    expect(partidoSegundo).toMatchObject({ ...resultado, id: siguienteId + 1 })
  })

  it('HU-2 consulta partidos ordenados y devuelve lista vacía si no hay partidos', async () => {
    const respuesta = await fetch(`${url}/equipos/camba-cua/partidos`)
    const partidosEquipo = await respuesta.json() as typeof fixture

    expect(respuesta.status).toBe(200)
    expect(partidosEquipo.map(({ id }) => id)).toEqual([1, 6, 9])
    expect(partidosEquipo[2]).toMatchObject({ golesLocal: null, golesVisitante: null })

    fixture.splice(0, fixture.length)
    const sinPartidos = await fetch(`${url}/equipos/camba-cua/partidos`)
    const partidosVacios = await sinPartidos.json()

    expect(sinPartidos.status).toBe(200)
    expect(partidosVacios).toEqual([])
  })
})
