import {test,expect} from '@playwright/test'

test.skip('iframes', async ({page})=>{

    await page.goto('https://ui.vision/demo/webtest/frames/')

    //Switch to frame by name or id

    const allFrames = await page.frames()
    console.log('Number of frames:', allFrames.length)
//3 ways to switch to frame - by name or id, by index and by locator

//Frame object - by name or id

//1.Approach - by name or url
//name
//const frame1 = page.frame({name: 'frame1'})
//  const frame1 = page.frame({url: 'https://ui.vision/demo/webtest/frames/frame_1.html'})
// await frame1.fill("//input[contains(@name,'mytext1')]", 'Hey hi')

//Approach 2 - Frame locator

await page.frameLocator("//frame[contains(@src,'frame_1')]").locator("//input[contains(@name,'mytext1')]").fill('Hi Guys')


})

test('iframes nest', async ({page})=>{

    await page.goto('https://ui.vision/demo/webtest/frames/')

    const frame3 = await page.frame({url: "https://ui.vision/demo/webtest/frames/frame_3.html"})
// await frame3.fill("//input[contains(@name,'mytext3')]", 'Hello')

//Nested frame

const childframe3 = await frame3.childFrames()
await childframe3[0].click("//span[text()='Hi, I am the UI.Vision IDE']")



})