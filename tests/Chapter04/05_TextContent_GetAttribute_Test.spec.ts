//import playwright
import {test,expect} from '@playwright/test';

test('GetTextEontent and Getattribute in Playwright',async({page})=>{
await page.goto('https://github.com/BakkappaN');
//using textContent()
// const name=await page.locator('[itemprop=name]').textContent();

//using innerText()
const name=await page.locator('[itemprop=name]').innerText();
const finalname=name?.trim();
console.log('TextContent is:'+finalname);
expect(finalname).toBe('Testers Talk');

//GetAttribute()
const attrVal=await page.getByTestId('projects').first().getAttribute('data-selected-links');
console.log('Attribute Value is:'+attrVal);
});