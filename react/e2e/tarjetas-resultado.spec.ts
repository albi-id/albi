import { expect, test } from '@playwright/test'

test('HU-1 permite identificar el resultado de cada partido', async ({ page }) => {
  await page.goto('/')

  const partidos = page.getByRole('article')
  const primerPartido = partidos.nth(0)
  const partidoPendiente = partidos.nth(8)

  await expect(partidos).toHaveCount(12)
  await expect(primerPartido).toContainText('Camba Cuá FC')
  await expect(primerPartido).toContainText('River Plate')
  await expect(primerPartido).toContainText('2 - 1')
  await expect(primerPartido.getByText('Ganador')).toBeVisible()
  await expect(partidoPendiente.getByText('Pendiente')).toBeVisible()
})
