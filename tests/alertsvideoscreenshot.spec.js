import {test,expect} from '@playwright/test'
//test.skip will skip that function alne whine executing

//Set video: 'on' under 'Use' code in playwright.config.js to get video recording for all the tests. These videos will be stored in the default location - test-results folder, inside the folder of the respective test and browser.


test.skip('Alerts Ok', async ({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/')

    //Alert OK
//Dialog window handler: Enabling - first set these steps amd then trigger the alert by clicking on the button

    page.on('dialog', async dialog=>{
    expect(dialog.type()).toBe('alert')
    expect(dialog.message()).toContain('I am an alert box!')
    await dialog.accept()

    })

    await page.click('#alertBtn')

})

test.skip('Alerts Ok and cancel', async ({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/')

//Dialog window handler: Enabling - first set these steps amd then trigger the alert by clicking on the button

    page.on('dialog', async dialog=>{
    expect(dialog.type()).toBe('confirm')
    expect(dialog.message()).toContain('Press a button!')
    // await dialog.accept() //Close by using OK button

    await dialog.dismiss() //Close by using Cancel button

    })

    await page.click("//button[text()='Confirmation Alert']")

})

//Prompt alert

test('Alert with Promp', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

    page.on('dialog', async dialog=>{
        expect(dialog.type()).toBe('prompt')
        expect(dialog.message()).toContain('Please enter your first name:')
        expect(dialog.defaultValue()).toBe('Harry Potter')
        await dialog.accept('Hallo') //Pass value to the prompt alert

    })
 await page.click("//button[text()='Prompt Alert']")
})