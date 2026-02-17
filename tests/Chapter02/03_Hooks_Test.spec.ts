import { test, expect } from '@playwright/test';

test.beforeAll(async () => {
    console.log('Running before all tests.............')
});

test.beforeEach(async({page})=>{
    console.log('Running beforeach test....')
    await page.goto('https://www.youtube.com/');
});

test.afterEach(async()=>{
console.log('Running after each test.........')
});

test.afterAll(async () => {
    console.log('Running after all tests........')
});

test('Test 1', async ({ page }) => {
    console.log('Test 1 execution started........');
    // await page.goto('https://www.youtube.com/');
    await page.locator('//input[@name="search_query"]').fill('playwright by testers talk');
    await page.locator('//button[@title="Search"]').click();
});

test('Test 2', async ({ page }) => {
    console.log('Test 2 execution started........');
    // await page.goto('https://www.youtube.com/');
    await page.locator('//input[@name="search_query"]').fill('playwright by testers talk');
    await page.locator('//button[@title="Search"]').click();
});
