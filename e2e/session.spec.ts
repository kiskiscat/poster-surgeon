import { test, expect } from '@playwright/test';
test("Compare the edited and original print proofs", async ({ page }) => {
  await page.goto('/');
  await expect(
    page.getByRole('heading', { name: 'Poster Surgeon', exact: true }),
  ).toBeVisible();
  for (const edit of ['Darken the ink', 'Shorten the measure', 'Open the leading'])
    await page.getByText(edit).click();
  await expect(page.getByText(/3 of 3 edits/)).toContainText('32 ch');
  await page.getByText('View original proof').click();
  await expect(page.getByText(/3 of 3 edits/)).toContainText('62 ch');
  await page.getByText('View edited proof').press('Enter');
  if (process.env.CAPTURE_PREVIEW && test.info().project.name === 'desktop')
    await page.screenshot({ path: 'docs/preview.png', fullPage: true });
  const width = page.viewportSize()!.width;
  await expect
    .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
    .toBeLessThanOrEqual(width);
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(page.locator(':focus')).toHaveCount(1);
});
