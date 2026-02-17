//import playwright
import { test, expect } from '@playwright/test';

test('Visual compariosn in Playwright', async ({ page }) => {
    await page.goto('https://github.com/login');
    await expect(page).toHaveScreenshot('GitHubLoginPage.png');
    //username locator
    const element = page.locator('#login_field');
    element.fill('Paywright');

    await expect(page).toHaveScreenshot('GitHubLoginPage.png');
})

test('Element visual compariosn in Playwright', async ({ page }) => {
    await page.goto('https://github.com/login');
    
    await expect(page).toHaveScreenshot('GitHubLoginPage.png');
    //loginform locator
    const element = page.locator('[class="authentication "]');
    await expect(element).toHaveScreenshot('GitHubLoginForm.png');

    await page.locator('#login_field').fill('playwright');
    await expect(element).toHaveScreenshot('GitHubLoginForm.png');
})