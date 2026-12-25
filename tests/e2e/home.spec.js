import { test, expect } from '@playwright/test';

test.describe('Info IGA Homepage & Navigation E2E', () => {
  test('homepage loads successfully', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('body')).toHaveText(/Websites built/i);
  });

  test('navigate to about page', async ({ page }) => {
    await page.goto('/about', { waitUntil: 'networkidle' });
    await expect(page.locator('body')).not.toBeEmpty();
  });

  test('navigate to solutions page', async ({ page }) => {
    await page.goto('/solutions', { waitUntil: 'networkidle' });
    await expect(page.locator('body')).not.toBeEmpty();
  });

  test('navigate to contact page', async ({ page }) => {
    await page.goto('/contact', { waitUntil: 'networkidle' });
    await expect(page.locator('body')).not.toBeEmpty();
  });

  test('capabilities section renders with 3-tier comparison', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    const capabilities = page.locator('#capabilities');
    await expect(capabilities).toBeVisible();
    await expect(capabilities).toContainText('Built for speed, clarity, and scale.');

    // Check 3-tier headers
    await expect(capabilities).toContainText('Speed');
    await expect(capabilities).toContainText('Core Web Vitals');
    await expect(capabilities).toContainText('Security');

    // Check status badges
    await expect(capabilities).toContainText('v4');
    await expect(capabilities).toContainText('MySQL 8');
  });
});