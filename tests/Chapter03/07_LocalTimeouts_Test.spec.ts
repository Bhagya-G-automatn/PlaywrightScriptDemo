//import playwright
import {test,expect} from '@playwright/test';
import { TIMEOUT } from 'node:dns';

test('Local Timeouts in Playwright',async({page})=>{
    test.setTimeout(1*60*1000); //takes the test timeout precedence over the the global timeout specified in the config/global setting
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