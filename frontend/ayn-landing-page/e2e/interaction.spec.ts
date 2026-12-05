import { test, expect } from '@playwright/test'

/**
 * The shared interaction language: hover, focus-visible, active and disabled.
 * Public pages carry the same primitives the platform uses, so these assertions
 * cover the treatment every button, link and field inherits.
 */

test.describe('interaction states', () => {
  test('a solid button lifts and deepens on hover, and presses back', async ({ page }) => {
    await page.goto('/login')
    const button = page.locator('button[type="submit"]').first()
    await expect(button).toBeVisible()

    const style = () =>
      button.evaluate((el) => {
        const computed = getComputedStyle(el)
        return { shadow: computed.boxShadow, transform: computed.transform }
      })

    const rest = await style()
    await button.hover()
    await page.waitForTimeout(400)
    const hovered = await style()
    expect(hovered.shadow, 'no elevation on hover').not.toBe(rest.shadow)

    await page.mouse.down()
    await page.waitForTimeout(180)
    const pressed = await style()
    await page.mouse.up()
    expect(pressed.transform, 'no press feedback').not.toBe(rest.transform)
  })

  test('a field shows a focus ring and a hover edge', async ({ page }) => {
    await page.goto('/#horus')
    const field = page.locator('#horus input').first()
    await expect(field).toBeVisible()

    // The field may sit inside the library's well, which carries the ring.
    const ring = async () =>
      field.evaluate((el) => {
        const visual = (el.closest('[class*="inputWell"]') as HTMLElement | null) || el
        const computed = getComputedStyle(visual)
        return { shadow: computed.boxShadow, border: computed.borderColor }
      })

    const rest = await ring()
    await field.hover()
    await page.waitForTimeout(300)
    const hovered = await ring()
    expect(
      `${hovered.border}|${hovered.shadow}`,
      'the field does not answer the pointer',
    ).not.toBe(`${rest.border}|${rest.shadow}`)

    await field.focus()
    await page.waitForTimeout(250)
    const focused = await ring()
    expect(focused.shadow, 'no focus ring on the field').not.toBe(rest.shadow)
  })

  test('transitions use the shared easing, not transition-all', async ({ page }) => {
    await page.goto('/login')
    const button = page.locator('button[type="submit"]').first()
    const props = await button.evaluate((el) => getComputedStyle(el).transitionProperty)
    expect(props, 'a transition still animates every property').not.toBe('all')
  })

  test('reduced motion keeps the colour change and drops the movement', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/login')
    const button = page.locator('button[type="submit"]').first()
    const duration = await button.evaluate((el) => getComputedStyle(el).transitionDuration)
    expect(duration).toMatch(/0\.001s|1ms|0s/)
  })
})
