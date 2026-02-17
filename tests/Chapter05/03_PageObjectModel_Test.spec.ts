import { test, expect } from '@playwright/test';
import { HomePage } from '../../src/pages/HomePage';

test('Page Object Model test in Playwright', async ({ page }) => {
   
    console.log('Test execution is started...');

     await page.setViewportSize({
        width: 1272,
        height: 927,   //1600 ,900
    });
    //Create object of the class
    const homePage = new HomePage(page);
    await homePage.goToURL();
    await homePage.searchWithKeywords(`${process.env.SEARCH_KEYWORDS}`);
    await homePage.validatePageTitle(`${process.env.SEARCH_KEYWORDS}` + ' - YouTube');
});