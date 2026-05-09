//const {test, expect} = require('@playwright/test')
import {test,expect} from '@playwright/test'

//creation of test block
//whenever we create Anonymous function (Arrow function) - we use fixture called Page
//Before that function we need ti use async keyword

test ('Home Page', async ({page}) =>{
    //Launch the app
    //before the page fixture - use await keyword
    await page.goto('https://www.demoblaze.com/')

    //Get the title and verify
    
    await expect (page).toHaveTitle('STORE')

    await page.click('id=login2')
    await page.fill('id=loginusername','kish@123')

    await page.fill('id=loginpassword','kish@123')
    await page.click('xpath=//button[text()="Log in"]')

    //verfy logout is visible

    const out = (page).locator("//a[text()='Log out']")
    //Assert log out is visible

    await expect (out).toBeVisible()

    //multiple web elements

    const links = await page.$$('a')

    for (const link of links){
        const linktext = await link.textContent()
        console.log(linktext)
    }

    await page.close()


})