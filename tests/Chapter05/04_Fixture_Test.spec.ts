import { test } from '../../src/fixture/TestFixture';
import { HomePage } from '../../src/pages/HomePage';

test('Implementing Fixtures in Playwright', async({page}) => {
    console.log('Test Execution started.....');

    //Create object of homepage
    const homepage = new HomePage(page);
    await homepage.goToURL();
    await homepage.searchWithKeywords(`${process.env.SEARCH_KEYWORDS}`);
    await homepage.validatePageTitle(`${process.env.SEARCH_KEYWORDS}` + ' - YouTube');
    console.log('Test Execution ended.....');
});
