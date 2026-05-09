import {test, expect} from '@playwright/test'
//before running this - set   fullyParallel: false, in playwright.config.js  
// also set the workers: process.env.CI ? 1 : undefined, in playwright.config.js

let page;

// test.beforeEach(async ({browser}) => {
//Group snytax
    // test.describe('Group 1', () => {
    
test.beforeAll(async ({browser}) => {

    page = await browser.newPage()
    //Login

    await page.goto("https://www.demoblaze.com/index.html")
    await page.locator("//a[text()='Log in']").click()

    await page.locator("//input[contains(@id,'loginusername')]").fill("kish@1234")
    await page.locator("//input[contains(@id,'loginpassword')]").fill("kish@1234")

    await page.locator("//button[text()='Log in']").click()
    await page.waitForTimeout(5000)
})

// test.afterEach(async()=>{
test.afterAll(async()=>{
//Logout
await page.locator("//a[text()='Log out']").click()

})

//tag syntax added as @sanity to the test name and then run the test using npx playwright test -grep \@sanity
test('hooks 1@sanity', async ()=>{

//Test home page
const products = await page.$$("//a[contains(@class,'hrefch')]")
expect(products).toHaveLength(9)
 await page.waitForTimeout(5000)
})

test('hooks 2', async ()=>{
    //Add product to cart
    await page.locator("//a[contains(@class,'hrefch') and text()='Samsung galaxy s6']").click()
    await page.locator("//a[text()='Add to cart']").click()

    page.on('dialog', async dialog =>{
        expect(dialog.message()).toContain("Product added")
        await dialog.accept()

    })
    await page.waitForTimeout(5000)


})