import request from 'supertest'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { app, fixture } from '../src/app.js'

type Partido = (typeof fixture)[number]

const estadoInicial = fixture.map((partido) => ({ ...partido }))

const restaurarFixture = () => {
  fixture.splice(0, fixture.length, ...estadoInicial.map((partido) => ({ ...partido })))
}

beforeEach(restaurarFixture)
afterEach(restaurarFixture)

describe('partidos', () => {
  it('CA-1 crea un resultado con ID consecutivo y admite duplicados', async () => {
    const siguienteId = Math.max(...estadoInicial.map(({ id }) => id)) + 1
    const resultado = {
      fecha: 4,
      local: 'camba-cua',
      visitante: 'river',
      golesLocal: 2,
      golesVisitante: 1,
      id: 999,
    }

    const primero = await request(app).post('/partidos').send(resultado)
    const segundo = await request(app).post('/partidos').send(resultado)

    expect(primero.status).toBe(201)
    expect(primero.body).toMatchObject({ ...resultado, id: siguienteId })
    expect(segundo.status).toBe(201)
    expect(segundo.body).toMatchObject({ ...resultado, id: siguienteId + 1 })
    expect(fixture.slice(-2)).toMatchObject([
      { ...resultado, id: siguienteId },
      { ...resultado, id: siguienteId + 1 },
    ])
  })

  it('CA-2 rechaza datos incompletos o inválidos con 400', async () => {
    const resultado = {
      fecha: 4,
      local: 'camba-cua',
      visitante: 'river',
      golesLocal: 2,
      golesVisitante: 1,
    }
    const respuestas = await Promise.all([
      request(app).post('/partidos').send({ ...resultado, golesVisitante: undefined }),
      request(app).post('/partidos').send({ ...resultado, local: undefined }),
      request(app).post('/partidos').send({ ...resultado, visitante: undefined }),
      request(app).post('/partidos').send({ ...resultado, fecha: 4.5 }),
      request(app).post('/partidos').send({ ...resultado, golesLocal: 2.5 }),
      request(app).post('/partidos').send({ ...resultado, golesVisitante: -1 }),
      request(app).post('/partidos').send({ ...resultado, local: 'equipo-inexistente' }),
      request(app).post('/partidos').send({ ...resultado, visitante: 'camba-cua' }),
    ])

    expect(respuestas[0].status).toBe(400)
    expect(respuestas[1].status).toBe(400)
    expect(respuestas[2].status).toBe(400)
    expect(respuestas[3].status).toBe(400)
    expect(respuestas[4].status).toBe(400)
    expect(respuestas[5].status).toBe(400)
    expect(respuestas[6].status).toBe(400)
    expect(respuestas[7].status).toBe(400)
  })

  it('CA-3 devuelve los partidos del equipo ordenados, incluso sin resultado', async () => {
    fixture.reverse()
    fixture.push(
      { id: 14, fecha: 4, local: 'camba-cua', visitante: 'river', golesLocal: 0, golesVisitante: 0 },
      { id: 13, fecha: 4, local: 'camba-cua', visitante: 'river', golesLocal: 1, golesVisitante: 0 },
    )

    const respuesta = await request(app).get('/equipos/camba-cua/partidos')

    expect(respuesta.status).toBe(200)
    expect((respuesta.body as Partido[]).map(({ id }) => id)).toEqual([1, 6, 9, 13, 14])
    expect((respuesta.body as Partido[])[2]).toMatchObject({
      id: 9,
      golesLocal: null,
      golesVisitante: null,
    })

    fixture.splice(
      0,
      fixture.length,
      ...fixture.filter(({ local, visitante }) => local !== 'camba-cua' && visitante !== 'camba-cua'),
    )
    const sinPartidos = await request(app).get('/equipos/camba-cua/partidos')

    expect(sinPartidos.status).toBe(200)
    expect(sinPartidos.body).toEqual([])
  })

  it('CA-4 devuelve 404 JSON para un equipo desconocido', async () => {
    const respuesta = await request(app).get('/equipos/equipo-inexistente/partidos')

    expect(respuesta.status).toBe(404)
    expect(respuesta.headers['content-type']).toContain('application/json')
    expect(respuesta.body).toHaveProperty('error')
  })
})