import { expect, test } from '@playwright/test';

test('shows page 404 for unknown route', async ({ page }) => {
  await page.goto('/some-unknown-route');

  await expect(page.getByText(/404|not found/u)).toBeVisible();

  await page.getByRole('link', { name: /back to characters/u }).click();

  await expect(page).toHaveURL(/\/characters\?page=1/u);
});

test('filters characters by search query and resets page to 1', async ({ page }) => {
  await page.goto('/characters?page=2');

  await page.getByRole('textbox').fill('Rick');
  await page.keyboard.press('Enter');

  await expect(page).toHaveURL(/search=Rick/u);
  await expect(page).toHaveURL(/page=1/u);
  await expect(page.getByText(/Rick/u).first()).toBeVisible();
});

test('navigates to the next page via pagination', async ({ page }) => {
  await page.goto('/characters?page=1');

  await page.getByRole('button', { name: /next|2/u }).click();

  await expect(page).toHaveURL(/page=2/u);
});

test('opens and closes character detail view', async ({ page }) => {
  await page.goto('/characters?page=1');

  const firstCard = page.getByRole('link').filter({ hasText: /Rick/u }).first();
  await expect(firstCard).toBeVisible();

  await firstCard.click();
  await expect(page).toHaveURL(/\/characters\/\d+\?page=1/u);

  await expect(page.getByText(/Status:/u)).toBeVisible();

  await page.getByRole('link', { name: /close/u }).click();
  await expect(page).toHaveURL(/\/characters\?page=1/u);
});
