import {test, expect} from '@playwright/test'

//to get screenshot for all test - set screenshot: 'on' under 'Use' code in playwright.config.js 
//these screenshots will be stored in the default location - test-results folder, inside the folder of the respective test and browser.

test.only('Page screenshot', async ({page}) =>{
 await page.goto("https://www.amazon.in/")
 await page.waitForTimeout(5000)

 await page.screenshot({path:'tests/screenshotsfolder/'+Date.now()+'amazonhome.png'})

})

test('Full screenshot', async ({page}) =>{
await page.goto("https://www.amazon.in/")
 await page.waitForTimeout(10000)
 
 await page.screenshot({path:'tests/screenshotsfolder/'+Date.now()+'fullamazon.png',fullPage:true})

})

test('Element screenshot', async ({page}) =>{

await page.goto("https://www.amazon.in/")
 await page.waitForTimeout(10000)
 
 await page.locator("(//div[contains(@class,'_Zmx1a_fluidQuadImageLabelBody_3tld0')])[1]").screenshot({path:'tests/screenshotsfolder/'+Date.now()+'elementamazon.png'})

})