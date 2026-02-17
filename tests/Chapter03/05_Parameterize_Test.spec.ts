//import playwright
import {test,expect} from '@playwright/test'

const searchkeywords=['Playwright by Testers Talk','Cypress by Testers Talk','API Testing by Testers Talk']

for(const searchkeyword of searchkeywords){
test(`Parameterization in playwright ${searchkeyword}`,async({page})=>{

  await page.goto('https://www.youtube.com/');

  await page.getByPlaceholder('Search',{exact:true}).first().fill(searchkeyword);
  await page.getByPlaceholder('Search',{exact:true}).press('Enter');

  //click on Playlist
//   await page.getByRole('link',{name:searchkeyword}).first().click();
  await expect(page).toHaveTitle(searchkeyword+' - YouTube');

});

}
