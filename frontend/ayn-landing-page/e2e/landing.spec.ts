import { test, expect, type Page } from '@playwright/test'

/**
 * The public landing, driven in a real browser against a real deployment.
 * BASE_URL points at the site under test; without it playwright.config.ts
 * starts the local dev server.
 */

async function useArabic(page: Page) {
  await page.addInitScript(() => {
    window.localStorage.setItem('ayn-ui-language', 'ar')
  })
}

test.describe('landing', () => {
  test('hero renders with a visible primary action', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveTitle(/Ayn/)
    await expect(page.locator('h1')).toBeVisible()

    const cta = page.locator('main section#readiness button').first()
    await expect(cta).toBeVisible()
  })

  test('the nav marks the section in view and jumps to it', async ({ page }) => {
    await page.goto('/')
    const nav = page.locator('#landing-nav')
    await expect(nav.locator('a').first()).toBeVisible()

    const second = nav.locator('a').nth(1)
    const target = (await second.getAttribute('href'))?.replace('#', '')
    await second.click()
    await expect(page).toHaveURL(new RegExp(`#${target}`))
    await expect(page.locator(`#${target}`)).toBeInViewport()

    await expect(nav.locator('a[data-active="true"]')).toHaveCount(1)
  })

  test('every footer link has a destination that resolves', async ({ page, baseURL }) => {
    await page.goto('/')
    const hrefs = await page.locator('footer a').evaluateAll((links) =>
      links.map((link) => ({
        href: link.getAttribute('href') || '',
        label: (link.textContent || '').trim(),
      })),
    )
    expect(hrefs.length).toBeGreaterThan(0)

    for (const { href, label } of hrefs) {
      expect(href, `footer link "${label}" has no href`).not.toBe('')
      expect(href, `footer link "${label}" points at nothing`).not.toBe('#')

      if (href.startsWith('#')) {
        await expect(page.locator(href), `anchor ${href} for "${label}"`).toHaveCount(1)
        continue
      }
      if (href.startsWith('mailto:')) continue

      const url = href.startsWith('http') ? href : `${baseURL}${href}`
      const response = await page.request.get(url, { maxRedirects: 5 })
      expect(response.status(), `footer link "${label}" -> ${href}`).toBeLessThan(400)
    }
  })

  test('the Thinker credit is a real link to Thinker', async ({ page }) => {
    await page.goto('/')
    const credit = page.locator('footer a[href*="thinkerlab"]')
    await expect(credit).toHaveCount(1)
    await expect(credit).toContainText(/Thinker/)
    await expect(credit).toHaveAttribute('rel', /noopener/)
  })

  test('hover gives feedback on the primary action and the nav', async ({ page }) => {
    await page.goto('/')

    const cta = page.locator('main section#readiness button').first()
    const readCta = () =>
      cta.evaluate((el) => {
        const style = getComputedStyle(el)
        return `${style.backgroundColor}|${style.boxShadow}|${style.transform}`
      })
    const before = await readCta()
    await cta.hover()
    await page.waitForTimeout(400)
    expect(await readCta(), 'the primary action does not change on hover').not.toBe(before)

    const navLink = page.locator('#landing-nav a').nth(2)
    const navBefore = await navLink.evaluate((el) => getComputedStyle(el).backgroundColor)
    await navLink.hover()
    await page.waitForTimeout(320)
    const navAfter = await navLink.evaluate((el) => getComputedStyle(el).backgroundColor)
    expect(navAfter, 'nav links do not change on hover').not.toBe(navBefore)
  })

  test('keyboard focus is visible on the nav', async ({ page }) => {
    await page.goto('/')
    const navLink = page.locator('#landing-nav a').first()
    await navLink.focus()
    const outline = await navLink.evaluate((el) => {
      const style = getComputedStyle(el)
      return { width: style.outlineWidth, style: style.outlineStyle }
    })
    expect(parseFloat(outline.width), 'nav focus ring is missing').toBeGreaterThan(0)
    expect(outline.style).not.toBe('none')
  })

  test('reduced motion turns the section animation off', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    const name = await page
      .locator('main section#product')
      .evaluate((el) => getComputedStyle(el).animationName)
    expect(name).toBe('none')
  })

  test('390 Arabic: one header action, no sideways scroll', async ({ page }) => {
    await useArabic(page)
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')

    await expect(page.locator('[dir="rtl"]').first()).toBeVisible()
    const headerCtas = page.locator('header [class*="primaryCta"]')
    const count = await headerCtas.count()
    for (let i = 0; i < count; i += 1) {
      await expect(headerCtas.nth(i)).toBeHidden()
    }

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    )
    expect(overflow, 'the page scrolls sideways at 390').toBeLessThanOrEqual(1)
  })
})
