//import playwright
import {test,expect } from "@playwright/test";


//write a test
//Launch browser
test('Capture Screenshots in palywright',async({page})=>{
    await page.goto('https://www.youtube.com/@testerstalk');
    //Element screenshot
    await page.locator('#page-header-banner').screenshot({path:'./Screenshots/ElementScreenshot.png'})
    
    //page screenshot
    await page.screenshot({path:'./Screenshots/PageScreenshot.png'});

   
//full page screenshot
await page.screenshot({path:'./Screenshots/FullPageScreenshot.png',fullPage:true});
})



