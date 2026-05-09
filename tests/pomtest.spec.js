import {test, expect} from '@playwright/test'
import {LoginPage} from '../.github/pages/LoginPage.js'
import {HomePage} from '../.github/pages/Homepage.js'
import {CartPage} from '../.github/pages/CartPage.js'


//import the LoginPage class from the LoginPage.js file to access the methods and properties defined in the class

test('pom test', async ({page}) =>{

    //Login

//Create an object of the LoginPage class to access the methods and properties defined in the class
//new keyword is used to create an instance of the class 
// and call the constructor method to initialize the properties of the class  

//While creating an object of the class. the constructor method will be called automatically 
// and the page fixture will be passed as an argument to the constructor method to initialize the properties of the class

//so we have to pass the page fixture as an argument while creating an object of the class 
// to initialize the properties of the class and access the methods defined in the class 

const login = new LoginPage(page)

    await login.gotoLoginPage()
    await login.login("kish@1234", "kish@1234")

    // Home
    const home = new HomePage(page)
    await home.addProductToCart("Samsung galaxy s6")
    await home.gotoCart()

    // Wait for cart page content to load (SPA, URL doesn't change)
    await page.locator('text=Products').waitFor()

    // Cart
    const cart = new CartPage(page)
    const status = await cart.verifyProductInCart("Samsung galaxy s6")
    expect(status).toBe(true)
})