import {test} from "@playwright/test"

test("play fav song from youtube using multiple",async({page})=>{
    await page.goto("https://www.youtube.com/")
    await page.locator("//input[@name='search_query']").fill("neelanjana poovin")
    await page.locator("//button[@title='Search']").click()
    await page.locator("//yt-formatted-string[@aria-label='Neelanjana Poovin | Paithrukam | Sureshgopi | Geetha | Bombay Jayasree | Kaithapram 4 minutes, 22 seconds']")
    await page.locator("//yt-formatted-string[contains(@class,'style-scope') and contains(@aria-label,'Neelanjana Poovin | Paithrukam | Sureshgopi | Geetha | Bombay Jayasree | Kaithapram')]").click();
    await page.waitForTimeout(9000)

})

test("xpathbysurroundings",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/gift-cards")
    await page.locator("//a[text()='$25 Virtual Gift Card']/../..//input[@value='Add to cart']").click();
    await page.waitForTimeout(5000)
})

test("select departure date easemytrips",async({page})=>{
    await page.goto("https://www.easemytrip.com/")
    await page.locator("//input[@placeholder='Departure']").click();
    await page.locator("//div[text()='Oct 2026']/../..//li[text()=27]").click()
    await page.waitForTimeout(4000)
})

test("xpathbystarts-with",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator("//input[starts-with(@placeholder,'Search')]").fill("iphone")
    await page.locator("//input[starts-with(@id,'nav-search')]").click();
    await page.locator("//span[starts-with(text(),'iPhone 16 128 GB: 5G Mobile Phone with Camera Control,')]").first().click()
    await page.waitForTimeout(2000)
})

test.only("xpathbyindex",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    //await page.locator("(//input[@value='Add to cart'])[1]").click()
//await page.locator("(//input[@value='Add to cart'])[last()").click()
//await page.locator("(//input[value='Add to cart'])[position()=3]").click()
await page.locator("(//a[normalize-space(text())='Books'])[1]").click();
await page.waitForTimeout(4000)
})