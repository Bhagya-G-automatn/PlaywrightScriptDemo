import { test, expect } from '@playwright/test';

test('Record at cursor test script', async ({ page }) => {
    await test.step('Launching URL', async () => {
        page.goto('https://practice-automation.com/');
    });

    await test.step('Click on Form Fields', async () => {
        await page.getByRole('link', { name: 'Form Fields' }).click();
    });

await test.step('Verify existance of username and password controls on a page',async()=>{
await expect(page.getByText('Name', { exact: true })).toBeVisible();
await expect(page.locator('#feedbackForm')).toContainText('Name');
await expect(page.getByText('Password',{ exact: true })).toBeVisible();
await expect(page.locator('#feedbackForm')).toContainText('Password1');
});

});