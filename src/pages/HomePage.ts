import { expect, Locator, Page } from "@playwright/test";

export class HomePage {
    readonly page: Page;
    readonly searchTextBox: Locator;

    constructor(page: Page) {
        this.page = page;

        //Elements
        this.searchTextBox = page.getByPlaceholder('Search', { exact: true });
    }
    //Methods
    async goToURL() {
        if (process.env.TEST_EXECUTION_ENV == 'qa') {
            await this.page.goto(`${process.env.YouTube_URL}`);
            console.log(`Tests are running in ${process.env.TEST_EXECUTION_ENV} env.`);
        } else if (process.env.TEST_EXECUTION_ENV == 'dev') {
            await this.page.goto(`${process.env.YouTube_URL}`);
            console.log(`Tests are running in ${process.env.TEST_EXECUTION_ENV} env.`);
        }
    }

    //search keyword
    async searchWithKeywords(keyword: string) {
        await this.searchTextBox.click();
        await this.searchTextBox.fill(keyword);
        await this.searchTextBox.press('Enter');
    }

    //validate page title
    async validatePageTitle(title: string) {
        await expect(this.page).toHaveTitle(title);
    }
}