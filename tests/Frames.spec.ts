import {test,expect} from '@playwright/test'

test.only("Single iFrames",async({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/")
    //page.frame
    let frame1=await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1'})
    await frame1!.locator("[name='mytext1']").fill("Lakshmi") //! ! to mention that it is not null


    //page.framelocator
    // let frame1=await page.frameLocator("//frame[@src='frame_1.html']")
    // await frame1.locator("[name='mytext1']").fill("Daksha")  //can locate like this also

    //contentframe

    // let frame1=await page.locator("//frame[@src='frame_1.html']").contentFrame();
    // await frame1.locator("[name='mytext1']").fill("Rudran")

})



// test("multiple i frame",async({page})=>{
// await page.goto("https://ui.vision/demo/webtest/frames/")
// })


test("nested iFrame",async({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/")
    let parentframe=await page.frameLocator("//frame[@src='frame_3.html']")
    let childframe=await parentframe.frameLocator("//iframe")
    let radiobutton=await childframe.locator("//span[text()='I am a human']/../../..//div[@class='AB7Lab Id5V1']")
    await radiobutton.check()
    await expect(radiobutton).toBeChecked()
})