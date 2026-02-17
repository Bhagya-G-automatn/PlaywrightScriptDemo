import {test,expect} from '@playwright/test';

test('Date picker in playwright',async({page})=>{
  await page.goto('https://jqueryui.com/datepicker/');
   
  //locate iframe
  const iframe=page.frameLocator('[class="demo-frame"]');

  //Hardcoded date
//   await iframe.locator('[class="hasDatepicker"]').fill('01/20/2026');

//Selecting dynamic date
// await iframe.locator('[class="hasDatepicker"]').click();
// await iframe.locator('.ui-datepicker-today').click();

//selecting past date
// await iframe.locator('[class="hasDatepicker"]').click();
// await iframe.locator('[title="Prev"]').click();
// await iframe.locator('text="22"').click();

//selecting future date
await iframe.locator('[class="hasDatepicker"]').click();
await iframe.locator('[title="Next"]').click();
await iframe.locator('text="11"').click();
});