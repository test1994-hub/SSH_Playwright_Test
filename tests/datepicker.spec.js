import { test, expect } from '@playwright/test'

test('DatePicker', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/')

  const dateInput = page.locator("xpath=//p[text()='Date Picker 1 (mm/dd/yyyy): ']//input")
  await expect(dateInput).toBeVisible({ timeout: 10000 })

  await dateInput.click()

  const year = '2027'
  const month = 'July'
  const date = '29'

  while (true) {
    const currentYear = (await page.locator('.ui-datepicker-year').textContent())?.trim()
    const currentMonth = (await page.locator('.ui-datepicker-month').textContent())?.trim()

    if (currentYear === year && currentMonth === month) {
      break
    }

    await page.locator('[title="Next"]').click() //Next button
    // await page.locator('[title="Prev"]').click() //Prev button
  }
  //$$ = select ALL elements that match
 const dates = await page.$$(".ui-state-default")

 for (const dt of dates) {
    if(await dt.textContent() == date){
        await dt.click()
        break;
    }
  }

  //Date selection without loop - direct selection
    await page.click(`//a[class="ui-state-default"] text="${date}"]`)

  
  await page.waitForTimeout(2000)
})


