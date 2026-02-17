//import playwright
import { test, expect } from '@playwright/test';
import { TIMEOUT } from 'node:dns';

test('Local Timeouts in Playwright', async ({ page }) => {
    test.setTimeout(1 * 60 * 1000); //takes the test timeout precedence over the the global timeout specified in the config/global setting
    //Launch URL
    await page.goto('https://www.youtube.com/');
    //Search textbox locator
    await page.getByPlaceholder('Search1', { exact: true }).click({timeout:5000});  //ovverride global action timeout setting  
})