import {test,expect} from '@playwright/test'

test('Multi' , async ({page}) =>{

//     await page.goto('https://testautomationpractice.blogspot.com/')

//     //select multiple optinos from Multi select dropdown
//  await page.selectOption('#colors',['Red', 'Green', 'Blue'])
// //check presence of value in the dropdown 

// const list = await page.locator('#colors').textContent()
// await expect(list.includes('Red')).toBeTruthy()

//Auto suggestion

await page.goto('https://www.amazon.in/')

await page.fill("(//input[contains(@id,'search')])[1]", 'Iphone')
//After type - search will load - so adding wait for seletor to wait for the options to load

await page.waitForSelector("//div[contains(@class,'suggestion-ellipsis')]")


//$$ - The method finds all elements matching the specified selector within the page. 
// If no elements match the selector, the return value resolves to []

const auto = await page.$$("//div[contains(@class,'suggestion-ellipsis')]")

for (const options of auto){
    console.log (await options.textContent())
}

 
})