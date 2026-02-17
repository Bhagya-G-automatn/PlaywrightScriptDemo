import { test, expect } from '@playwright/test';

test('Iterating through matching elements in Playwright', async ({ page }) => {

    await page.goto('https://github.com/BakkappaN');
    const repositLnks = await page.$$('.repo'); //$$ used to get list of elements

    console.log('repo count is: ' + await page.locator('.repo').count())
    for (const repositLnk of await page.locator('.repo').all()) {
        // const reptext=repositLnk.textContent();
        // console.log('Repository text is: '+reptext);
        console.log(await repositLnk.textContent());
    }
});