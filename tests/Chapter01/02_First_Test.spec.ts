//import playwright
import {test,expect} from '@playwright/test'

// import {test,expect} from 'playwright.sync_api import sync_playwright'
// from playwright_stealth import stealth_sync


    // with sync_playwright() as pw:
    //     browser = pw.chromium.launch(headless=True)
    //     context = browser.new_context()
    //     page = context.new_page()

    //     stealth_sync(page)
//write a test
test('My first Playwright Typescript Test',async({page})=>{
    //launch url
 await page.goto('https://www.google.com/');
    
//search keyword
await page.getByRole('combobox', { name: 'Search' }).fill('Playwright by testers talk');
await page.getByRole('button', { name: 'Upload files or images' }).click();
//getByRole('combobox', { name: 'Search' }).
await page.getByRole('button', { name: 'Google Search' }).click();
//click on Playlist link
// await page.locator('iframe[name="a-km0qjq7so622"]').contentFrame().getByRole('checkbox', { name: 'I\'m not a robot' }).click();

await page.getByRole('link', { name: 'Playwright by Testers Talk' }).first().click();

//verify the title
await expect(page).toHaveTitle('Playwright by Testers Talk - YouTube');

})

