import { test, expect } from '@playwright/test';

test('upload files', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/FileUpload.html');

  await page.waitForSelector('//input[contains(@id,"input-4")]')

  await page.locator('//input[contains(@id,"input-4")]').click

  await page.locator('//input[contains(@id,"input-4")]').setInputFiles(
    'tests\mousekeyboard.spec.js'
  );

  //Remove the file from the list

await page.locator('//input[contains(@id,"input-4")]').setInputFiles([])


  await page.waitForTimeout(5000);
});