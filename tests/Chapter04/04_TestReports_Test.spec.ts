//import playwright
import { test, expect } from '@playwright/test';

//Grouping tests using describe method
test.describe('SanityTesting', () => 
    {
    test('Test 1', async ({ page }) => 
        {
        await page.goto('https://www.youtube.com/');
        await page.getByPlaceholder('Search', { exact: true }).fill('Playwright by tester talk');
        await page.getByPlaceholder('Search', { exact: true }).press('Enter');
        //verify URL
        await expect(page).toHaveURL('https://www.youtube.com/results?search_query=Playwright+by+tester+talk');

    })

});

test.describe('RegressionTesting', () => {

    test('Test 2', async ({ page }) => {
        await page.goto('https://www.youtube.com/');
        await page.getByPlaceholder('Search', { exact: true }).fill('Playwright by Testers Talk');
        await page.getByPlaceholder('Search', { exact: true }).press('Enter');
        //verify title
       await expect(page).toHaveTitle('Playwright by Testers Talk - YouTube');

    });

    test('Test 3', async ({ page }) => {
        await page.goto('https://www.youtube.com/');
        await page.getByPlaceholder('Search', { exact: true }).fill('Playwright by Testers Talk');
        await page.getByPlaceholder('Search', { exact: true }).press('Enter');
        //verify title
       await expect(page).toHaveTitle('Playwright by Testers Talk - YouTube');

    })

    test('Test 4', async ({ page }) => {
        await page.goto('https://www.youtube.com/');
        await page.getByPlaceholder('Search', { exact: true }).fill('Playwright by Testers Talk');
        await page.getByPlaceholder('Search', { exact: true }).press('Enter');
        //verify title
       await expect(page).toHaveTitle('Playwright Typescript by Testers Talk - YouTube');
    })
});