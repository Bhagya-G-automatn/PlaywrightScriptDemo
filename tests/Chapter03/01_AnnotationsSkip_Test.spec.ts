import { test,expect } from '@playwright/test';

test('Test 1',async({page})=>{
  await page.goto('https://www.youtube.com/')
await page.getByPlaceholder('Search',{exact:true}).first().fill('Palywright by testers talk');
await page.getByPlaceholder('Search',{exact:true}).first().press('Enter');

//Verify URl
await expect(page).toHaveURL('https://www.youtube.com/results?search_query=Palywright+by+testers+talk')

});


//To skip Test 2-using skip method
test.skip('Test 2',async({page})=>{
  await page.goto('https://www.youtube.com/')
await page.getByPlaceholder('Search',{exact:true}).first().fill('Palywright by testers talk');
await page.getByPlaceholder('Search',{exact:true}).first().press('Enter');

//Verify URl
await expect(page).toHaveURL('https://www.youtube.com/results?search_query=Palywright+by+testers+talk')

});