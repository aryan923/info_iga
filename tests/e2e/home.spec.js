import { test, expect } from '@playwright/test';

test.describe('Info IGA Homepage & Navigation E2E', () => {
  test('homepage loads successfully', async ({ page }) => {
    test.setTimeout(45000);
    await page.goto('/', { waitUntil: 'load' });
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('body')).toHaveText(/Websites and web apps built/i);
    await expect(page.locator('#hero-typed-word')).not.toHaveText('perform', { timeout: 4000 });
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

    await expect(page.locator('#showreel-frame')).toBeVisible();
    await expect(page.locator('#showreel-video source')).toHaveAttribute('src', '/videos/showreel.webm');
    await page.locator('#showreel-frame').click();
    await expect(page.locator('#showreel-dialog')).toHaveAttribute('open', '');
    await page.locator('#showreel-dialog-close').click();
    await expect(page.locator('#showreel-dialog')).not.toHaveAttribute('open', '');

    await expect(page.locator('#process')).toContainText('How We Ship');
    await expect(page.locator('#services')).toContainText('Specialized Digital Capabilities');
    await page.locator('[data-service-item="3"]').click();
    await expect(page.locator('[data-service-item="3"]')).toHaveAttribute('data-active', 'true');
    await expect(page.locator('#services-preview-domain')).toHaveText('ui.infoiga.com');
    await expect(page.locator('#moving-lines')).toHaveCount(0);

    await expect(page.locator('#industries')).toContainText('SaaS & Startups');
    await expect(page.locator('#industries-grid img')).toHaveCount(0);
    await expect(page.locator('#industries-collage [data-industry-tile]')).toHaveCount(8);
    await expect(page.locator('#industries a[href="/industries/ecommerce"]').first()).toBeVisible();

    await expect(page.locator('#admin-showcase')).toHaveCount(0);
    await expect(page.locator('#technologies')).toContainText('Cloud & Security');

    await expect(page.locator('#testimonials')).toContainText('Trusted by Teams Who Ship Fast');
    await page.locator('[data-quote-switch]').first().click();
    await expect(page.locator('#testimonial-spotlight')).toContainText('Elena Rostova');
    await expect(page.locator('[data-spot-project-domain]')).toHaveText('veloce.store');

    await page.locator('[data-orbit-card="2"]').click();
    await expect(page.locator('#project-expand-modal')).toBeVisible();
    await page.locator('#project-modal-quote').click();
    await expect(page.locator('#service_select')).toHaveValue('E-Commerce Website Development');
    await expect(page.locator('#scope-estimator')).toHaveCount(0);

    const faq = page.locator('#faq');
    await expect(faq).toContainText('Frequently Asked Questions');
    const secondToggle = faq.locator('[data-faq-toggle]').nth(1);
    await secondToggle.click();
    await expect(secondToggle).toHaveAttribute('aria-expanded', 'true');
  });
});