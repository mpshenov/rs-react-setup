import { expect, test } from '@playwright/test';

test('shows page 404 for unknown route', async ({ page }) => {
  await page.goto('/some-unknown-route');

  await expect(page.getByText(/404|not found/iu)).toBeVisible();

  await page.getByRole('link', { name: /back to characters/iu }).click();

  await expect(page).toHaveURL(/\/characters\?page=1/iu);
});

test('filters characters by search query and resets page to 1', async ({ page }) => {
  await page.goto('/characters?page=2');

  await page.getByRole('textbox').fill('Rick');
  await page.keyboard.press('Enter');

  await expect(page).toHaveURL(/search=Rick/iu);
  await expect(page).toHaveURL(/page=1/iu);
  await expect(page.getByText(/Rick/iu).first()).toBeVisible();
});

test('navigates to the next page via pagination', async ({ page }) => {
  await page.goto('/characters?page=1');

  await page.getByRole('button', { name: /next|2/iu }).click();

  await expect(page).toHaveURL(/page=2/iu);
});

test('opens and closes character detail view', async ({ page }) => {
  await page.goto('/characters?page=1');

  const firstCard = page.getByRole('link').filter({ hasText: /Rick/iu }).first();
  await expect(firstCard).toBeVisible();

  await firstCard.click();
  await expect(page).toHaveURL(/\/characters\/\d+\?page=1/iu);

  await expect(page.getByText(/Status:/iu)).toBeVisible();

  await page.getByRole('link', { name: /close/iu }).click();
  await expect(page).toHaveURL(/\/characters\?page=1/iu);
});
