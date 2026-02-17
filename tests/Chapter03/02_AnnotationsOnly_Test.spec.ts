import { test, expect } from '@playwright/test';

test('Test 1', async ({ page }) => {
  await page.goto('https://www.youtube.com/')
  await page.getByPlaceholder('Search', { exact: true }).first().fill('Palywright by testers talk');
  await page.getByPlaceholder('Search', { exact: true }).first().press('Enter');

  //Verify URl
  await expect(page).toHaveURL('https://www.youtube.com/results?search_query=Palywright+by+testers+talk')

});



test('Test 2', async ({ page }) => {
  await page.goto('https://www.youtube.com/')
  await page.getByPlaceholder('Search', { exact: true }).first().fill('Palywright by testers talk');
  await page.getByPlaceholder('Search', { exact: true }).first().press('Enter');

  //Verify URl
  await expect(page).toHaveURL('https://www.youtube.com/results?search_query=Palywright+by+testers+talk')

});

//To run only Test3-using Only method
test.only('Test 3', async ({ page }) => {
  await page.goto('https://www.youtube.com/')
  await page.getByPlaceholder('Search', { exact: true }).first().fill('Palywright by testers talk');
  await page.getByPlaceholder('Search', { exact: true }).first().press('Enter');

  //Verify URl
  await expect(page).toHaveURL('https://www.youtube.com/results?search_query=Palywright+by+testers+talk')

});