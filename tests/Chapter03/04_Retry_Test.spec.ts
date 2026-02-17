//import playwright
import {test,expect} from '@playwright/test';

test('Retry in Playwright',async({page})=>{

    await page.goto('https://www.youtube.com/');
    await page.getByPlaceholder('Search',{exact:true}).first().fill('Playwright by testers talk');
    await page.getByPlaceholder('Search',{exact:true}).press('Enter');

    await expect(page).toHaveTitle('Playwright typescript by testers talk - YouTube');
})