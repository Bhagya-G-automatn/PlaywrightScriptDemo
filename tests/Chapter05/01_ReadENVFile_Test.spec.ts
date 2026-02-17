//import playwright
import { test, expect } from '@playwright/test';

test('Read ENV file config in Playwright', async ({ page }) => {
    //Launch URL
    await page.goto(`${process.env.YouTube_URL}`);

    //search
    await page.getByPlaceholder('Search', { exact: true }).first().fill('Playwright by Testers Talk');
    await page.getByPlaceholder('Search', { exact: true }).press('Enter');

    await expect(page).toHaveTitle('Playwright by Testers Talk - YouTube');

})