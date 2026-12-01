import { test, expect } from '@playwright/test';

test('login form works', async ({ page }) => {
  await page.goto('/');

  // Open the login form
  await page
    .getByRole('main')
    .getByRole('button', { name: 'Sign in' })
    .click();

  // Verify the login fields are visible
  const email = page.getByRole('textbox', { name: 'you@example.com' });
  const password = page.getByRole('textbox', { name: '••••••••' });

  await expect(email).toBeVisible();
  await expect(password).toBeVisible();

  // Enter dummy test data
  await email.fill('playwright-test@example.com');
  await password.fill('NotARealPassword123!');

  // Verify the fields contain the values
  await expect(email).toHaveValue('playwright-test@example.com');
  await expect(password).toHaveValue('NotARealPassword123!');
});