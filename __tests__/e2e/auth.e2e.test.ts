import { test, expect } from '@playwright/test';

test.describe('Authentication Flow', () => {
  test('User can register', async ({ page }) => {
    await page.goto('/signup');
    await page.fill('input[name="name"]', 'Test User');
    await page.fill('input[name="email"]', 'testuser@example.com');
    await page.fill('input[name="password"]', 'password123');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/dashboard');
  });

  test('User can log in', async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[name="email"]', 'testuser@example.com');
    await page.fill('input[name="password"]', 'password123');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/dashboard');
  });

  test('User can logout', async ({ page }) => {
    await page.goto('/dashboard');
    await page.click('button#logout');
    await expect(page).toHaveURL('/login');
  });
});