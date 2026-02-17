import {test,expect} from '@playwright/test'

test('validate first ts',async({page})=>{
// await page.goto("https://www.flipkart.com/")
// await page.getByRole('link', { name: 'Flipkart', exact: true }).click
// await expect(page).toHaveTitle('Online shopping')})

await page.goto('https://www.google.com/');
    
//search keyword
await page.locator('//div[@class="a4bIc"]/textarea').first().fill('Playwright by Testers Talk');
await page.locator('//div[@class="FPdoLc lJ9FBc"]//input').first().click();
})