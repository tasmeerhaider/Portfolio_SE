import { test, expect } from '@playwright/test';

test('Dynamic QA Automated Scan', async ({ page }) => {
  // Catch any JavaScript console errors
  page.on('pageerror', exception => { throw new Error(`Console Error Found: ${exception}`); });

  // Emulate mobile device screen
  await page.setViewportSize({ width: 390, height: 844 });

  await page.goto('https://tasmeerhaider.github.io/Portfolio_SE');

});
