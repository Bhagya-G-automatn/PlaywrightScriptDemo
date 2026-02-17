import {test,expect} from '@playwright/test';

test(`Test 1`,async({page})=>{

  await page.goto('https://www.youtube.com/');

  await page.getByPlaceholder('Search',{exact:true}).first().fill('Playwright by Testers Talk');
  await page.getByPlaceholder('Search',{exact:true}).press('Enter');
  //Verify page title
  await expect(page).toHaveTitle('Playwright by Testers Talk - YouTube');
});

test('Test 2',async({page})=>{
    expect(true).toBe(true);

});

test('Test 3',async({page})=>{
    expect(true).toBe(true);
});
