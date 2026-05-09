exports.CartPage = class CartPage {

    constructor(page) {

        this.page = page
        this.allProducts = "//tbody[@id='tbodyid']/tr/td[2]"
    }

    async verifyProductInCart(productName) {
        const products = await this.page.$$(this.allProducts)
        for (const product of products) {
            console.log(await product.textContent())
            if (await product.textContent() === productName) {
                return true
            }
        }
        return false
    }}