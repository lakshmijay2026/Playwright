import {test} from '@playwright/test'


test("keyboard action",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
await page.locator("#name").click()
// await page.keyboard.type("Lakshmi")
await page.keyboard.insertText("Lakshmi M")

//press

await page.keyboard.press("Control+A")
await page.keyboard.press("Control+c")
await page.keyboard.press("Tab")
await page.keyboard.press("Control+V")


//donw
await page.keyboard.down("Tab")
await page.keyboard.up("Tab")
await page.keyboard.insertText("lakshmi@2026")
await page.waitForTimeout(2000)


})


test.only("assignment- tyme name incapital lketter-keyboard action",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    await page.keyboard.press("CapsLock")
    await page.locator("#name").click()
    // await page.keyboard.down("Shift")
    await page.keyboard.press("l")
    await page.keyboard.press("a")
    await page.keyboard.press("k")
    // await page.keyboard.up("Shift")
    
    await page.waitForTimeout(2000)

})