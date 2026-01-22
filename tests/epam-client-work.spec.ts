// Initial test file header
// This file will contain Playwright test for EPAM client work navigation

import { test, expect } from '@playwright/test';

test.describe('EPAM site - Client Work navigation', () => {
  test('should navigate to client work from Services', async ({ page }) => {
    // 1. Navigate to EPAM
    await page.goto('https://www.epam.com/', { waitUntil: 'networkidle' });

    // 2. Select "Services" from the header menu
    // The Services menu might be a top-level link. We'll try accessible role first.
    const servicesLink = page.getByRole('link', { name: /Services/i });
    if (await servicesLink.count() > 0) {
      await servicesLink.first().click();
    } else {
      await page.locator('text=Services').first().click();
    }

    // Wait a short time for the menu or navigation
    await page.waitForLoadState('networkidle');

    // 3. Click the "Explore Our Client Work" link.
    const exploreLink = page.getByRole('link', { name: /Explore Our Client Work/i });
    if (await exploreLink.count() > 0) {
      await exploreLink.first().click();
    } else {
      // fallback to text locator
      const alt = page.locator('text=Explore Our Client Work');
      if (await alt.count() > 0) await alt.first().click();
    }

    await page.waitForLoadState('networkidle');

    // 4. Verify that the "Client Work" text is visible on the page.
    const clientWork = page.getByText(/Client Work/i);
    await expect(clientWork.first()).toBeVisible();
  });
});