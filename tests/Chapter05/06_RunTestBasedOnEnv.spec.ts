import { test } from '../../src/fixture/TestFixture';

test('Run Test Based on Environment', async ({ page, homePage, testData }) => {
    await homePage.goToURL();
    await homePage.searchWithKeywords(String(testData.Module1TestData?.Skill1));
    await homePage.validatePageTitle(String(testData.Module1TestData?.Skill1) + ' - YouTube');
    console.log(`Skill: ${String(testData.Module1TestData?.Skill1)}`);
    console.log(`Skill: ${String(testData.Module1TestData?.Skill2)}`);
    console.log(`Skill: ${String(testData.Module1TestData?.Skill3)}`);
})