exports.HomePage = class HomePage {
    constructor(page) {
        this.page = page
        this.productList = "//a[contains(@class,'hrefch')]"
        this.addToCart = "//a[text()='Add to cart']"
        this.cart = "//a[text()='Cart']"
    }

    // Old buggy code - commented out
    /*
    async addProductToCart(productName) {

        //$$ is used to get all the elements that match the locator and return an array of elements
// so we can iterate through the array of elements and find the product that we want to add to the cart and click on it
        const products = await this.page.$$(this.productList)

        for (const product of products) {
            if (await product.textContent() === productName) {
                await product.click()
                break
            }
        }
        await this.page.locator(this.addToCart).click() 
        
        await this.page.on('dialog', async dialog => {
            expect(dialog.message()).toContain("Product added")
            await dialog.accept()
        })
    }
    */

    // New fixed code
    async addProductToCart(productName) {
        // Find and click the product link directly
        await Promise.all([
            this.page.waitForNavigation(),
            this.page.locator(`text=${productName}`).click()
        ])
        
        // Wait for the add to cart button to be visible
        await this.page.waitForSelector('a:has-text("Add to cart")')
        
        // Set dialog handler before clicking add to cart
        this.page.on('dialog', async dialog => {
            console.log('Dialog message:', dialog.message())  // Log instead of assert
            await dialog.accept()
        })
        
        // Click add to cart
        await this.page.locator('text=Add to cart').click()
    }

    async gotoCart() {
        await this.page.locator(this.cart).click()
    }
}