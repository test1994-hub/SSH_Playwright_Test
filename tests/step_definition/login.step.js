import {Given, When, Then} from '@cucumber/cucumber';

import {chromium} from '@playwright/test';
import {strictEqual} from 'assert';
//Why strictEqual? Because it checks for both value and type equality. 
// It ensures that the expected and actual values are not only equal in value
//  but also of the same type, providing a more robust assertion for testing purposes.
 let browser;
 let page;

 Given ('user on login page', async function(){

    browser = await chroium.launch({headless:false})
    page = await browser.newPage()
    await page.goto('https://www.demoblaze.com/index.html')
    await page.locator('#login2').click();
 }
  ) 

 When ('user enter username and password', async function(){
    await page.locator('#loginusername').fill('testuser');
    await page.locator('#loginpassword').fill('testpassword');
    await page.locator("//button[text()='Log in']").click();
 } )
//Instead of And used in feature file - we can use 'When' or 'Then' in step definition file. It will work fine.

 Then ('user should be logged in successfully', async function(){
    // Add assertions to verify successful login
    const title = await page.title()
      strictEqual(title, 'Demo Web Shop')
 })
