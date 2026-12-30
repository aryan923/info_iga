import { test, expect } from '@playwright/test';

test.describe('Info IGA Homepage & Navigation E2E', () => {
  test('homepage loads successfully', async ({ page }) => {
    test.setTimeout(45000);
    await page.goto('/', { waitUntil: 'load' });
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

  test('process, services, testimonials, scope estimator, and faq sections render and toggle', async ({ page }) => {
    test.setTimeout(60000);
    await page.goto('/', { waitUntil: 'load' });

    await expect(page.locator('#showreel')).toContainText('Tailored Web & Mobile Interfaces');
    await expect(page.locator('#showreel-video source')).toHaveAttribute('src', '/videos/showreel.webm');
    await page.locator('#showreel-frame').click();
    await expect(page.locator('#showreel-dialog')).toHaveAttribute('open', '');
    await page.locator('#showreel-dialog-close').click();
    await expect(page.locator('#showreel-dialog')).not.toHaveAttribute('open', '');

    await expect(page.locator('#process')).toContainText('How We Ship');
    await expect(page.locator('#services')).toContainText('Specialized Digital Capabilities');
    await page.locator('[data-service-item="3"]').click();
    await expect(page.locator('#service-detail-desc')).toContainText('High-craft design systems');
    await expect(page.locator('#moving-lines')).toContainText('CUSTOM WEB ENGINEERING');

    const admin = page.locator('#admin-showcase');
    await expect(admin).toContainText('Custom Admin Systems Built for Operators');
    await admin.locator('[data-admin-tab="catalog"]').click();
    await expect(admin).toContainText('High-Rise Pleated Tailored Black Pants');
    await admin.locator('[data-admin-tab="customers"]').click();
    await expect(admin).toContainText('Emily Davis');

    await expect(page.locator('#testimonials')).toContainText('Trusted by Teams Who Ship Fast');

    const scope = page.locator('#scope-estimator');
    await expect(scope).toContainText('Estimate Your Project Scope');
    await scope.locator('[data-scope-type="ecommerce"]').click();
    await expect(scope.locator('#scope-timeline-output')).toContainText('Weeks');

    const faq = page.locator('#faq');
    await expect(faq).toContainText('Frequently Asked Questions');
    const secondToggle = faq.locator('[data-faq-toggle]').nth(1);
    await secondToggle.click();
    await expect(secondToggle).toHaveAttribute('aria-expanded', 'true');
  });
});