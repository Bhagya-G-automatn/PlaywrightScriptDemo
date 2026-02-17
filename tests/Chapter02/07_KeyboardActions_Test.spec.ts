//import playwright
import {test,expect} from '@playwright/test';

test('Keyboard actions in Playwright',async({page})=>{
  await page.goto('https://www.google.com/');

  //Enter key from keyboard
//   await page.getByLabel('Search',{exact:true}).first().click();
//   await page.getByLabel('Search',{exact:true}).first().fill('Playwright by testers talk');
// await page.getByLabel('Search',{exact:true}).first().press('Enter');
 
  //Selecting and deleting from keyboard
//   await page.keyboard.press('Control+A');
//   await page.keyboard.press('Delete');

//Enter TAB and Enter Key
await page.getByLabel('Search',{exact:true}).first().click();
await page.keyboard.press('Tab');
await page.keyboard.press('Enter');

});