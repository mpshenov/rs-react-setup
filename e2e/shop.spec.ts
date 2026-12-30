import { test, expect } from '@playwright/test';

test('add to cart and change quantity', async ({ page }) => {
  await page.goto('/products');
  await page
    .getByRole('button', { name: /add to cart/i })
    .first()
    .click();
  await page.getByRole('link', { name: /cart/i }).click();
  await expect(page.getByText(/total/i)).toBeVisible();
  await page.getByRole('button', { name: '+' }).first().click();
  await expect(page.getByText(/total/i)).toBeVisible();
});

test('cart persists across navigation', async ({ page }) => {
  await page.goto('/products');
  await page
    .getByRole('button', { name: /add to cart/i })
    .first()
    .click();
  await page.goto('/cart');
  await expect(page.getByText(/total/i)).toBeVisible();
  await page.goto('/products');
  await page.goto('/cart');
  await expect(page.getByText(/total/i)).toBeVisible();
});

test('theme toggle', async ({ page }) => {
  await page.goto('/products');
  await page.getByLabel(/theme/i).selectOption('dark');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});
