import {test,expect} from '@playwright/test'

test('Assert demo', async ({page}) => {

    await page.goto('https://www.demoblaze.com/')

    const phonename = await page.locator("//a[text()='HTC One M9']")

    //Hard assertion 

    // await expect(phonename).toBeEnabled()

    //Soft assertion 

    // await expect.soft(phonename).toBeDisabled()

    //Negative assertion

    await expect(phonename).not.toBeDisabled()

    await page.waitForTimeout(5000) //pausing the code for 5 seconds

})

