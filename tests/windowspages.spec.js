import {test, expect, chromium} from '@playwright/test'

test('windows and pages', async () => {

    const browser = await chromium.launch()
    const context = await browser.newContext()
        const page1 = await browser.newPage()
            // const page2 = await browser.newPage()

            const allPages = context.pages()
            console.log(allPages.length)

    await page1.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await expect(page1).toHaveTitle("OrangeHRM")

    // await page2.goto("https://www.google.com/")
    // await expect(page2).toHaveTitle("Google")

    //To handle new page that opens on clicking a link or button, we can use the context.waitForEvent() method to wait for the 'page' event and get the new page object.

    const pagePromise = context.waitForEvent('page')
    await page1.locator("//a[text()='OrangeHRM, Inc']").click()

    

    const newPage = await pagePromise
    expect(newPage).toHaveTitle("OrangeHRM: All in One HR Software for Businesses")

    await page1.waitForTimeout(5000)
    await newPage.waitForTimeout(5000)

    browser.close()

})




