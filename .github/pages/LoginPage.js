exports.LoginPage = class LoginPage {

    constructor (page){

        this.page = page
        this.loginlink = "#login2"
        this.username = "//input[contains(@id,'loginusername')]"
        this.password = "//input[contains(@id,'loginpassword')]"
        this.loginbutton = "//button[text()='Log in']"
    }

    async gotoLoginPage(){

        await this.page.goto("https://www.demoblaze.com/index.html")
    }

    async login(username, password){
        await this.page.locator(this.loginlink).click()

        await this.page.locator(this.username).fill(username)
        await this.page.locator(this.password).fill(password)
        await this.page.locator(this.loginbutton).click()
        
        // Wait for the login modal to disappear
        //await this.page.waitForSelector('#logInModal', { state: 'hidden' })
        await this.page.waitForTimeout(5000)
    }
}