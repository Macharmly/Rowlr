import { test, expect } from '@playwright/test';

test('Rowlr landing page loads', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle(/Rowlr/i);
});