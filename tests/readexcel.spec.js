import {test,expect} from '@playwright/test'

//1.Import xlsx

import * as XLSX from 'xlsx'

//2.import path from 'path' = to read the file from the system
import path from 'path'

//3.path.join(__dirname, '../data/TestData.xlsx') = dirname is the current directory and 
// then we are going to data folder and then we are going to read the TestData.xlsx file
const testdata = path.join(__dirname, './data/TestData.xlsx')

//./ (single dot) = Means “current directory”, ../ (double dot) = Means “parent directory” 
// and ../../ (triple dot) = Means “grandparent directory”. 

test('excel', async ({page}) =>{
 // Read the Excel workbook
    const workbook = XLSX.readFile(testdata)
       // Select the sheet by name
    const worksheet = workbook.Sheets['Sheet1']
//convert the sheet data to json format. why? because it’s easier to access row data in JavaScript.
 const exceltojson = XLSX.utils.sheet_to_json(worksheet)

 console.log(exceltojson)

    await page.goto('https://www.demoblaze.com/index.html')
    await page.locator('#login2').click()
   

    await page.locator('#loginusername').fill(exceltojson[0].username);
   await page.locator('#loginpassword').fill(exceltojson[0].password);
    await page.locator("//button[text()='Log in']").click();

   

})