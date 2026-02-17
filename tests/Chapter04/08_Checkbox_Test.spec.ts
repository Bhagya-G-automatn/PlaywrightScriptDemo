import { test, expect } from '@playwright/test';

test('Working with cheboxes in Playwright', async ({ page }) => {
    //Launch the URL
    await page.goto('https://jqueryui.com/checkboxradio/');
    //Locate the frame
    const iframe = await page.frameLocator('.demo-frame');
    //locate the
    await expect(iframe.locator('[for=checkbox-1]')).not.toBeChecked();
    await iframe.locator('[for=checkbox-1]').click();
    await expect(iframe.locator('[for=checkbox-1]')).toBeChecked();
});