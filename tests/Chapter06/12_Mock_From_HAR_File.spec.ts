// Import playwright module
import { tr } from '@faker-js/faker/.';
import { test, expect } from '@playwright/test';

/**
 * Author Testers Talk
 */
test('Mock API from HAr file in playwright', async ({ page }) => {
//Recording a HAR file
    await page.routeFromHAR('./har/fruits.har',{
        url:'*/**/api/v1/fruits',
        update:false //true -to create har file first time
    })

    //Go to URL
await page.goto('https://demo.playwright.dev/api-mocking');
    //Validate the text
    await expect(page.getByText('Strawberry')).toBeVisible();
    await expect(page.getByText('playwright typescript by testers talk')).toBeVisible();
    await expect(page.getByText('playwright javascript by testers talk')).toBeVisible();
    await expect(page.getByText('cypress typescript by testers talk')).toBeVisible();


});