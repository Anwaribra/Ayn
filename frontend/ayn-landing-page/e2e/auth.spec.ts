import { test, expect } from '@playwright/test';

test.describe('Authentication flow', () => {
    test('the landing page loads with its shell', async ({ page }) => {
        await page.goto('/');
        await expect(page).toHaveTitle(/Ayn/);
        await expect(page.locator('header').first()).toBeVisible();
        await expect(page.locator('footer').first()).toBeVisible();
    });

    test('the login page offers the sign-in form', async ({ page }) => {
        await page.goto('/login');
        await expect(page.locator('input[type="email"], input[name="email"]').first()).toBeVisible();
        await expect(page.locator('input[type="password"]').first()).toBeVisible();
        await expect(page.locator('button[type="submit"]').first()).toBeVisible();
    });

    test('the signup page offers account creation', async ({ page }) => {
        await page.goto('/signup');
        await expect(page.locator('input[type="email"], input[name="email"]').first()).toBeVisible();
        await expect(page.locator('input[type="password"]').first()).toBeVisible();
    });
});
