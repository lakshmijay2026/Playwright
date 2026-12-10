import {test,expect} from "@playwright/test"

test("new tab",async({browser})=>{
    let context=await browser.newContext();
    let parentPage=await context.newPage();
    await parentPage.goto("https://testautomationpractice.blogspot.com/")
    let [childTab]= await Promise.all([
        context.waitForEvent('page'),
        parentPage.locator("//button[text()='New Tab']").click()
    ])
    await expect(childTab).toHaveURL("https://www.pavantestingtools.com/")
    console.log(await childTab.url());
    console.log(await childTab.title());
})
test("new tab1",async({browser})=>{
    let context=await browser.newContext();
    let parentPage=await context.newPage();
    await parentPage.goto("https://demoapps.qspiders.com/ui/browser/newTab?sublist=1")
    let [childTab]= await Promise.all([
        context.waitForEvent('page'),
        parentPage.locator("//button[text()='view more']").first().click()
    ])
    let text=await childTab.locator("//h1[text()='Luxury Watch']").textContent();
    console.log(text);
    
    await expect(childTab.locator("//h1[text()='Luxury Watch']")).toHaveText("Luxury Watch")
    
})
test("new window",async({browser})=>{
    let context=await browser.newContext();
    let parentPage=await context.newPage();
    await parentPage.goto("https://demoapps.qspiders.com/ui/browser?sublist=0")
    let [childWindow]= await Promise.all([
        parentPage.waitForEvent("popup"),
        parentPage.locator("//button[text()='view more']").first().click()
    ])
    let text=await childWindow.locator("//h1[text()='Luxury Watch']").textContent();
    console.log(text);
    
    await expect(childWindow.locator("//h1[text()='Luxury Watch']")).toHaveText("Luxury Watch")
    
})

test("flipkart",async({browser})=>{
    let context=await browser.newContext();
    let parentPage=await context.newPage();
    await parentPage.goto("https://www.flipkart.com/")
    await parentPage.waitForLoadState('load')
    await parentPage.locator(".b3wTlE").click();
    await parentPage.locator("//input[@title='Search for Products, Brands and More']").first().fill("dress")
    await parentPage.keyboard.press("Enter")
    
    let [childTab]= await Promise.all([
        context.waitForEvent('page'),
        parentPage.locator(".MZeksS").first().click()
    ])
    await childTab.locator("//div[text()='M']").click();
    
    await parentPage.waitForTimeout(2000)
    
})

test("multiple window",async({browser})=>{
    let context=await browser.newContext();
    let parentPage=await context.newPage();
    await parentPage.goto("https://www.shoppersstack.com/products_page/70")
    let [childWindows]= await Promise.all([
        parentPage.waitForEvent("popup"),
        parentPage.locator("#compare").click()
    ])
    // await parentPage.waitForLoadState('load')
    // // console.log(parentPage.viewportSize());
    
    // await childWindows.waitForLoadState('load')
// we are giving hardcoded wait since load wait not applying wait properly
    await parentPage.waitForTimeout(2000)
    await childWindows.waitForTimeout(2000)
    let allwindow=context.pages()
    console.log(allwindow.length)

    for (let t of allwindow){
     console.log(t.url())
    }   

    for (const pw of allwindow){
        const title=await pw.title()
        if(title.includes("Online Shopping Site for Mobiles, Electronics, Furniture, Grocery, Lifestyle, Books & More. Best Offers!"))
        {
            await pw.setViewportSize({width:1366,height:768})
            let searchfield=await pw.locator("//input[@title='Search for Products, Brands and More']").first()
            await searchfield.fill("iphone")
            await expect(searchfield).toHaveValue("iphone")
            console.log(await searchfield.inputValue())
            
            
        }
    }
    
    
})

test.only("multiple window-assignment",async({browser})=>{
    let context=await browser.newContext();
    let parentPage=await context.newPage();
    await parentPage.goto("https://testautomationpractice.blogspot.com/")
    let [childWindows]= await Promise.all([
        parentPage.waitForEvent("popup"),
        parentPage.locator("#PopUp").click()
        // parentPage.locator("#PopUp").click()  //sometimes it will show 2 windows in one click,sometimes not..we have to double click then
    ])
    
    await parentPage.waitForTimeout(2000)
    await childWindows.waitForTimeout(2000)
    let allwindow=context.pages()
    console.log(allwindow.length)

    for (let t of allwindow){
     console.log(t.url())
    }   

    for (const pw of allwindow){
        const title=await pw.title()
        if(title.includes("Fast and reliable end-to-end testing for modern web apps | Playwright"))
        {
            await pw.setViewportSize({width:1366,height:768})
            // await expect(pw.url()).toBe("https://playwright.dev/")
            await expect(pw).toHaveURL("https://playwright.dev/")
            console.log(await pw.url());
            
        }
    }
    
    
})