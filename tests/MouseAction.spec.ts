import {test,expect} from '@playwright/test'

test("Click",async({page})=>{
    // await page.goto("https://demoapps.qspiders.com/ui/button?sublist=0")
    // await page.locator("#btn").click()//left click
    // await expect(page.locator(".text-green-600")).toContainText("You selected")


    //* Right click

    await page.goto("https://demoapps.qspiders.com/ui/button/buttonRight?sublist=1")
    await page.locator("#btn_a").click({button:'right',clickCount:2,delay:1000})
    await page.locator("//div[text()='Yes']").click();
    await expect(page.locator(".text-green-600")).toContainText("You selected")

    let box=await page.locator("#btn_a").boundingBox();
    await page.mouse.click(box!.x+box!.width/2,box!.y+box!.height/2,{button:'right'})
    await page.locator("//div[text()='Yes']").click();
    await expect(page.locator(".text-green-600")).toContainText("You selected")
})

test("doubleclick",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/button/buttonRight?sublist=1")
    
    //locator based

    // await page.locator("#btn_a").click({clickCount:2})
    await page.locator("#btn_a").dblclick()
    
    //mouse action

    let box=await page.locator("#btn_a").boundingBox()
    await page.mouse.click(box!.x+box!.width/2,box!.y+box!.height/2,{clickCount:2})
    await page.mouse.dblclick(box!.x+box!.width/2,box!.y+box!.height/2)

})

test("hover,xy cordinates,click and hold,release",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/clickHold?sublist=0")
    // await page.locator("#circle").hover()
    let circle=await page.locator("#circle").boundingBox()
    await page.mouse.move(circle!.x+circle!.width/2,circle!.y+circle!.height/2)
    await page.mouse.down();
    await page.waitForTimeout(2000)
    await page.mouse.up()


})
test("drag and drop",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/dragDrop/dragToMultiple?sublist=3")
    // //drag to
    // let source=await page.locator("//div[text()='Mobile Charger']")
    // let target=await page.locator("//div[text()='Mobile Accessories']/parent::div")
    // await source.dragTo(target)
    // await page.waitForTimeout(2000)

    // //mouse action

    // let source=await page.locator("//div[text()='Mobile Charger']").boundingBox()
    // await page.mouse.move(source!.x+source!.width/2,source!.y+source!.height/2)
    // await page.mouse.down()
    // let target=await page.locator("//div[text()='Mobile Accessories']/parent::div").boundingBox()
    // await page.mouse.move(target!.x+target!.width/2,target!.y+target!.height/2)
    // await page.mouse.up()
    // await page.waitForTimeout(2000)
    
    
    //hover,down,up

    let source=await page.locator("//div[text()='Mobile Charger']").hover()
    await page.mouse.down()
    let target=await page.locator("//div[text()='Mobile Accessories']/parent::div").hover()
    await page.mouse.up()
    await page.waitForTimeout(5000)
})


test("scroll",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/scroll/newTabVertical")
    await page.mouse.wheel(0,1000)
    await page.waitForTimeout(5000)
    await page.mouse.wheel(0,-500)
    await page.waitForTimeout(5000)

    await page.goto("https://doodles.google/")
    await page.locator("#monthDropdown").scrollIntoViewIfNeeded()
    await page.waitForTimeout(5000)
})


test.only("assignment-slide",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/slider?sublist=0")
    let source=await page.locator("#slide").boundingBox()
    await page.mouse.move(source!.x+source!.width/2,source!.y+source!.height/2)
    await page.mouse.down()
    await page.waitForTimeout(2000)
    await page.mouse.up();

})
