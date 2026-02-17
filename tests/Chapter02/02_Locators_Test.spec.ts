//import playwright
import {test, expect} from "@playwright/test";

//launch URL
test('Locators in Playwright',async({page})=>{
  await page.goto('https://practice-automation.com//');  

  //click on Form Fields
  await page.getByRole('link',{name:'Form Fields'}).click();
/*
  //getByRole The element's accessible name (usually its visible text content or associated aria-label)
  //textbox
  await page.getByRole('textbox',{name:'Password'}).fill('test123');
 
  //Checkbox
  await page.getByRole('checkbox',{name:'Coffee'}).check(); //or click

  //radio button
  await page.getByRole('radio',{name:'Yellow'}).click(); */

  //getByLabel-The Playwright getByLabel() locator is used to find an input element by the text of its associated <label> element, aria-labelledby element, or aria-label attribute
//  await page.getByLabel('Name',{exact:true}).fill('Johnny');

  // await page.goto('https://github.com/BakkappaN/');
//   await page.getByLabel('Homepage',{exact:true}).first().click();

// await page.getByAltText("View BakkappaN's full-sized avatar").click();
  
//getByTestID
// await page.getByTestId('email').fill('test@testing.com');

// await page.getByTestId('Courses').first().click();

//getByText
// await page.getByText('About').click();

//getByPlaceholder
// await page.getByPlaceholder('Enter message here').fill('welcome');

//locator -used for both xpath and css selector
//using xpath
// await page.locator('//input[@name="email"]').first().fill('test@testing.com');

//using cssSelector
// await page.locator('input[name="email"]').fill('test@testing.com');

//getByTitle- we can use it whichever control has title attribute
await page.getByTitle('No fake emails!').fill('no fake email');
});