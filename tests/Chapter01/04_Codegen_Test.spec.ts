import { test, expect } from '@playwright/test';

test('Playwright test with Codegen',{ tag: ['@PlaywrightWithJenkins'] }, async ({ page }) => {
  await page.goto('https://www.youtube.com/');
  await page.getByRole('link', { name: 'Home', exact: true }).click();
  await page.getByRole('combobox', { name: 'Search' }).click();  
  await page.getByRole('combobox', { name: 'Search' }).fill('playwright by testers talk');
  await page.getByRole('combobox', { name: 'Search' }).press('Enter');
  //await expect(page.getByRole('link', { name: '#5 Playwright Vs Selenium' })).toBeVisible();
});