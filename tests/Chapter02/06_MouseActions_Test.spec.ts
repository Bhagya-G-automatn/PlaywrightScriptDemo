import { test, expect } from '@playwright/test'

test('Mouse actions in Playwright', async ({ page }) => {
    await page.goto('https://practice-automation.com//');
    // await page.getByRole('link',{name:'Form Fields'}).click();
    //mouse normal/left button click
    // await page.getByRole('link',{name:'Home'}).click({button:'left'});

    //mouse middle button click
    // await page.getByRole('link',{name:'Home'}).click({button:'middle'});

    //mouse right button click
    // await page.getByRole('link',{name:'Form Fields'}).click({button:'right'});

    //mouse hover
    // await page.getByRole('link',{name:'Form Fields'}).hover();

    //double click
    await page.getByRole('link', { name: 'Form Fields' }).dblclick();



});
