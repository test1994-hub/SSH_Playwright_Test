import {test,expect} from '@playwright/test'

test('Action check', async ({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/')

    //Input box assertions

     await expect(page.locator("//input[contains(@id,'name')]")).toBeVisible()
     await expect(page.locator("//input[contains(@id,'name')]")).toBeEmpty()

    // Radio button to click use check method
//   await page.locator("//input[@value='Male']").check()
  

  // Assert whether the radio button is checked or not
//   await expect(page.locator("//input[@value='Male']")).toBeChecked()

  // Check female radio button is not selected
//   await expect(page.locator("//input[@value='Female']")).not.toBeChecked()

  // await page.waitForTimeout(5000)

  //Multiple checkboxes

  const checkboxes = [
    "//input[contains(@id,'tuesday')]",
    "//input[contains(@id,'wednesday')]",
    "//input[contains(@id,'sunday')]" 
     ]

     for (const locator of checkboxes){
        await page.locator(locator).check()

     }

     //To Uncheck the checkboxes

        for (const locator of checkboxes){

            if (await page.locator(locator).isChecked()) {
               await page.locator(locator).uncheck()
            }
        }
        
  // Dropdown

  //label visible text
  await page.locator("//select[contains(@id,'country')]").selectOption({label: 'Japan'})

  //value visible text
  await page.locator("//select[contains(@id,'country')]").selectOption({value: 'uk'})

  //visible text
  await page.locator("//select[contains(@id,'country')]").selectOption('India')

  //index
  await page.locator("//select[contains(@id,'country')]").selectOption({index: 3})
  //by text
 await page.selectOption("//select[contains(@id,'country')]", 'India')

 //Assertion for dropdown
//1.Check total number of options in dropdown

const countries = await page.locator("//select[contains(@id,'country')]/option")
await expect(countries.toHaveCount(10))

//selct option by dropdown using loop
 const options = await page.$$("//select[contains(@id,'country')]/option")
for (const option of options){

  const text = await option.textContent()

  if(text.includes('India'))
  {
    await page.selectOption("//select[contains(@id,'country')]", text)
    break
  }

}






  await page.close()
})


    
