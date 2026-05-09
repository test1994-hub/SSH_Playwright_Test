import{test,expect} from '@playwright/test'

test('Tables', async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    const table = await page.locator("//table[@id='productTable']")

    //1.get total no.of rows and columns

    const columns = await table.locator('thead tr th')

console.log('Number of columns:', await columns.count())

const rows = await table.locator("tbody tr")

console.log('Number of rows:', await rows.count())
expect (await columns.count()).toBe(4)
expect (await rows.count()).toBe(5)

//2.Select check box for product 4

const filteredRows = rows.filter({

    has: page.locator("td"),
    hasText: 'Smartwatch'
})
await filteredRows.locator("input").check()
await page.waitForTimeout(2000)

})

//3.Selelct multple checkbox - Reuaseable function created outside of test block

async function selectProduct(rows, page, name) 
{

    const filteredRows = rows.filter({

        has: page.locator("td"),
        hasText: name
    })
    await filteredRows.locator("input").check()
}

await selectProduct(rows, page, 'Smartwatch')
await selectProduct(rows, page, 'Headphones')

await page.waitForTimeout(2000)
