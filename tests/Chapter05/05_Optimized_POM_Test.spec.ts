// import {test,expect} from '@playwright/test';
import { test } from "../../src/fixture/TestFixture";

test('Implementing Otimized fixtures in Playwright',async({page,homePage})=>{
    await homePage.goToURL();
    await homePage.searchWithKeywords(`${process.env.SEARCH_KEYWORDS}`);
    await homePage.validatePageTitle(`${process.env.SEARCH_KEYWORDS}`+' - YouTube');
});