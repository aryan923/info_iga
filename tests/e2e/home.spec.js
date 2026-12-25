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

  test('services section renders with service cards', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    const services = page.locator('#services');
    await expect(services).toBeVisible();
    await expect(services).toContainText('Specialized Digital Services');
    await expect(services).toContainText('Website Development');
  });
});