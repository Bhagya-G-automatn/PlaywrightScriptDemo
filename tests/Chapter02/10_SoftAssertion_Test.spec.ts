import {test,expect} from '@playwright/test';

test('Hard Assertions in Playwright',async({page})=>{
  await page.goto('https://www.youtube.com/');

  //To check whether element is visible or not
  await expect(page.getByPlaceholder('Search',{exact:true}).first()).toBeVisible();

  //To check whether element is editable or not
  await expect(page.getByPlaceholder('Search',{exact:true}).first()).toBeEditable();

  //To check whether element is enabled or not
await expect(page.getByPlaceholder('Search',{exact:true}).first()).toBeEnabled();

  //To check whether element is empty or not
  await expect(page.getByPlaceholder('Search',{exact:true}).first()).toBeEmpty();

  //locate search textbox
 await page.getByPlaceholder('Search',{exact:true}).first().fill('playwright by testers talk');
 await page.getByPlaceholder('Search',{exact:true}).first().press('Enter');

 //Verify URL
 await expect(page).toHaveURL('https://www.youtube.com/results?search_query=playwright+by+testers+talk');

//Verify title
await expect.soft(page).toHaveTitle('playwright typescript by testers talk - YouTube');

//Verify text
await expect(page.locator('//a[text()="Testers Talk"]').first()).toHaveText('Testers Talk');

//Verify Count

await expect(page.locator('//a[text()="Testers Talk"]')).toHaveCount(22);
});