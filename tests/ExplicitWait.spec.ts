import {test,expect} from "@playwright/test"

test("explicit wait-element based wait",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator("input#twotabsearchtextbox").fill("shoes")
    // await page.locator("//div[@role='row']",{hasText:" for woman"}).waitFor()
    // await page.locator("//div[@role='row']").first().waitFor({timeout:2000})
    // await page.locator("//div[@role='row']").first().waitFor({state:'visible'})
    await page.locator("//div[@role='row']").first().waitFor({timeout:2000,state:'visible'})
    let textsuggestion:string[]=await page.locator("//div[@role='row']").allInnerTexts();
    console.log(textsuggestion);
})

test("Page based wait",async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/login")
    await page.locator("#username").fill("tomsmith")
    await page.locator("#password").fill("SuperSecretPassword!")
    await Promise.all([
        page.waitForNavigation(),page.locator("[type='submit").click()
    ])
    await expect(page).toHaveURL(/secure/)
})

test("wait for loadstate",async({page})=>{
    await page.goto("https://www.amazon.in/")
    
    await page.locator("#nav-cart-count-container").click();
    // await page.waitForLoadState('domcontentloaded')
    // await page.waitForLoadState('load')
    await page.waitForLoadState('networkidle')
    await expect(page).toHaveURL(/cart/)
})

test("wait for event",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
    await page.locator("#writeArea").fill("Im downloading a file")
    let [downloadfile]=await Promise.all([
        page.waitForEvent('download'),
        page.locator("#downloadButton").click()
        
    ])
    console.log(await downloadfile.path())    

})

test("custom wait1",async({page})=>{
    await page.goto("https://www.amazon.in/")
    
    await page.locator("#nav-cart-count-container").click();
    await page.waitForFunction(()=>{
        return document.readyState==='complete'
    })
    await expect(page).toHaveURL(/cart/)
})
test("custom wait 2",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator("input#twotabsearchtextbox").fill("shoes")
    await page.waitForFunction(()=>{
        let elements=document.querySelectorAll(".s-suggestion-container")
        return elements.length>1
    })
    let textsuggestion:string[]=await page.locator("//div[@role='row']").allInnerTexts();
    console.log(textsuggestion);
})