import {test,expect} from '@playwright/test';

test('Iterating through matching elements in Playwright',async({page})=>{

    await page.goto('https://github.com/BakkappaN');

    const repositLnks=await page.$$('.repo'); //$$ used to get list of elements
    for (const repositLnk  of repositLnks)    {
        const reptext=await repositLnk.textContent();
        console.log('Repository text is: '+reptext);       
    }
console.log('==================================================');
    for (let index = 0; index < repositLnks.length; index++) {
        const text = await repositLnks[index].textContent();
        console.log('Text from 2 for loop: '+text);        
    }

console.log('==================================================');
const repositLnks2=await page.locator('.repo');
const count=await repositLnks2.count();
for (let index = 0; index < count; index++) {
    const text = await repositLnks2.nth(index).textContent();
    console.log('Text from 3rd loop '+text);    
}
});