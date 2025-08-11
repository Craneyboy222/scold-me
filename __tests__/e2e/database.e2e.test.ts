import { test, expect } from '@playwright/test';

test.describe('End-to-End Tests', () => {
  test('User registration and login', async ({ page }) => {
    await page.goto('http://localhost:3000');
    await page.click('text=Sign Up');
    await page.fill('#email', 'e2euser@example.com');
    await page.fill('#name', 'E2E User');
    await page.fill('#password', 'password123');
    await page.click('text=Register');
    await page.click('text=Log In');
    await page.fill('#email', 'e2euser@example.com');
    await page.fill('#password', 'password123');
    await page.click('text=Submit');
    expect(await page.isVisible('text=Welcome E2E User')).toBeTruthy();
  });

  test('Project creation and display', async ({ page }) => {
    await page.goto('http://localhost:3000/login');
    await page.fill('#email', 'e2euser@example.com');
    await page.fill('#password', 'password123');
    await page.click('text=Submit');
    await page.click('text=Create Project');
    await page.fill('#title', 'E2E Project');
    await page.fill('#description', 'End-to-end project description');
    await page.click('text=Submit');
    expect(await page.isVisible('text=E2E Project')).toBeTruthy();
  });
});