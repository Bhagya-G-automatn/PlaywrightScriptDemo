//import playwright
import {test,expect} from '@playwright/test';

test('Timeouts in Playwright',async({page})=>{
    //Launch URL
    await page.goto('https://www.youtube.com/');
    //Search textbox locator
    await page.getByPlaceholder('Search',{exact:true}).click();
    await page.getByPlaceholder('Search',{exact:true}).first().fill('Playwright by Testers Talk');
    await page.getByPlaceholder('Search',{exact:true}).press('Enter');
    //Verify title
    await expect(page).toHaveTitle('Playwright by Testers Talk - YouTube');
    //hard/manual wait
  
    await page.waitForTimeout(60000);//60000=60seconds=1min
    //Throws an error :Test timeout of 60000 ms exceeded, as it exceeded the timeout from config file
})