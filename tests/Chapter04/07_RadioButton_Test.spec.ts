import { test, expect } from '@playwright/test';

test('Working with Radio Buttons in Playwright', async ({ page }) => {
    await page.goto('https://jqueryui.com/checkboxradio/');
    const iframe = await page.frameLocator('.demo-frame');

    // Check by default it is not checked
    await expect(iframe.locator('[for=radio-1]')).not.toBeChecked();
    //click on radio button
    await iframe.locator('[for=radio-1]').click();
    //verify the radio button is checked
    await expect(iframe.locator('[for=radio-1]')).toBeChecked();
})