import { test, expect } from '@playwright/test';
import path from 'path';
import { readExcelFile } from '../../src/utils/ExcelHelper';

const filePath = path.join(__dirname, '../../test-data/qa/TestData.xlsx');
const records = readExcelFile(filePath);

/*
*Author Testers Talk
*/
for (const record of records) 
{
    test(`Data Driven Testing using Excel file in Playwright: ${record.Skill2}`, async ({ page }) => {
        //launch URL
        await page.goto('https://www.youtube.com/');
        //Search keyword
        await page.getByPlaceholder('Search', { exact: true }).first().fill(record.Skill2);
        await page.getByPlaceholder('Search', { exact: true }).press('Enter');
        //validate the title of the page
        await expect(page).toHaveTitle(record.Skill2 + ' - YouTube');
    });
}