//import playwright
import { test, expect } from '@playwright/test';

test('Handling alerts in playwright', async ({ page }) => {
    //Launch URl
    await page.goto('https://www.selenium.dev/documentation/webdriver/interactions/alerts/');
    //To accept the dialog
    page.once('dialog', dialog => {
        console.log('Dialog type is: ' + dialog.type());
        dialog.accept();
        console.log('Alert message is:' + dialog.message());
    })
    await page.getByText('See an example alert', { exact: true }).click();
});

test('Handling Confirm popups in playwright', async ({ page }) => {
    await page.goto('https://www.selenium.dev/documentation/webdriver/interactions/alerts/');
    page.once('dialog', dialog => {
        console.log('Dialog type is: ' + dialog.type());
        console.log('Confirm popup message is: ' + dialog.message());
        // dialog.accept(); //to click on OK button
        dialog.dismiss(); //To click on 'Cancel' button
    })
    await page.getByText('See a sample confirm', { exact: true }).click();
});

test('Handling Prompt popup alert in Playwright', async ({ page }) => {
    await page.goto('https://www.selenium.dev/documentation/webdriver/interactions/alerts/');
    page.once('dialog', async (dialog) => {
        console.log('Dialog type is: ' + dialog.type());
        console.log('Prompt alert message is: ' + dialog.message());
        await dialog.accept('Playwright');       
    })
    await page.getByText('See a sample prompt', { exact: true }).click();
});