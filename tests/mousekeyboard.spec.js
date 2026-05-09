import {test, expect} from '@playwright/test';
test ('MouseKeyboard', async ({page})=>{

    // await page.goto('https://demo.opencartmart.com/ordercoupon/')

    // //Hover action

    // await page.locator("//a[text()='Desktops']").hover()

    // //Right click action
    // await page.locator("//a[text()='Desktops']").click({button: 'right'})

    // //double click action

    // await page.locator("//a[text()='MacBook']").dblclick()

    // await page.goto("https://www.globalsqa.com/demo-site/draganddrop/")

    // const drag1 = await page.locator("//h5[text()='High Tatras']")
    // const drop1 = await page.locator("//span[text()='Trash']")

    // await drag1.dragTo(drop1)

    //Keyboard actions

        await page.goto('https://gotranscript.com/text-compare')

        // await page.locator("//textarea[contains(@name,'text1')]").fill("Hello World")
//another approach by type method
        await page.type("//textarea[contains(@name,'text1')]", "Hello World")

        //Ctrl +A, Ctrl+C, TAB, Ctrl+V

        await page.keyboard.press('Control+A')
        await page.keyboard.press('Control+C')
        await page.keyboard.down('Tab')
        await page.keyboard.up('Tab')
        await page.keyboard.press('Control+V')  


    await page.waitForTimeout(5000)

})