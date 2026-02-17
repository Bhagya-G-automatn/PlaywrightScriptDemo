import { test, expect } from '@playwright/test'

test('Multiple browsers/tabs in playwright typescript', async ({ page, browser }) => {

    await page.goto('https://www.youtube.com/');
    await page.getByPlaceholder('Search', { exact: true }).first().fill('Playwright by Testers Talk');
    await page.getByPlaceholder('Search', { exact: true }).press('Enter');
    await expect(page).toHaveTitle('Playwright by Testers Talk - YouTube');

    //New browser session    
    const context2 = await browser.newContext();
    const page2 = await context2.newPage();

    await page2.goto('https://www.youtube.com/')
    await page2.getByPlaceholder('Search', { exact: true }).first().fill('Cypress by Testers Talk');
    await page2.getByPlaceholder('Search', { exact: true }).press('Enter');

    await expect(page2).toHaveTitle('Cypress by Testers Talk - YouTube');

    //new tab
    const newtab=context2.newPage();
    await (await newtab).goto('https://www.github.com');

});

