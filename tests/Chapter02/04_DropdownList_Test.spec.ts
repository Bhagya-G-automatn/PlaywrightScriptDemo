import {test,expect} from '@playwright/test';

test('Dropdown test in playwright',async({page})=>{
    await page.goto('https://practice-automation.com//');

    //click on FormFields
    await page.getByRole('link',{name:'Form Fields'}).click();

    //select dropdown value
    // await page.locator('//select[@id="automation"]').selectOption('undecided');

    //select by text
    await page.locator('//select[@id="automation"]').selectOption('No');

    //validate all options in the dropdown
    await expect(page.locator('#automation > option')).toHaveText(['','Yes','No','Undecided'])
})