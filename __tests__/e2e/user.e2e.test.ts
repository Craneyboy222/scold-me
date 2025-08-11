import { test, expect } from '@playwright/test';

test.describe('User Management', () => {
  test('User can update profile', async ({ page }) => {
    await page.goto('/dashboard');
    await page.click('a#profile-link');
    await page.fill('input[name="name"]', 'Updated User');
    await page.click('button[type="submit"]');
    await expect(page.locator('input[name="name"]').inputValue()).toBe('Updated User');
  });

  test('User can view projects', async ({ page }) => {
    await page.goto('/dashboard');
    await page.click('a#projects-link');
    await expect(page.locator('.project').count()).toBeGreaterThan(0);
  });
});