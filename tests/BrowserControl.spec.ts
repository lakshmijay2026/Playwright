import {chromium, test} from "@playwright/test"

test("browser control",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    let size=page.viewportSize();
    console.log(size);
    await page.setViewportSize({width:800,height:500})
    let size1=page.viewportSize();
    console.log(size1);
    await page.waitForTimeout(2000)
    let titleofapp:string=await page.title()
    let urlofapp:string=await page.url()    
    console.log(titleofapp);
    console.log(urlofapp);  

})

test("contextcookies",async({browser})=>{
    const context1=await browser.newContext()
    const page1=await context1.newPage()
    await page1.goto("https://demowebshop.tricentis.com/")
    console.log(await context1.cookies());
    const context2=await browser.newContext()
    const page2=await context2.newPage();
    await page2.goto("https://google.com/")
    console.log(await context2.cookies())   
    
})

test("chromium",async({})=>{
    let browser=await chromium.launch()
    let context=await browser.newContext()
    let page=await context.newPage()
    await page.goto("https://google.com")
})

test.only("screenshot",async({page})=>{
    await page.goto("https://google.com")
    //await page.screenshot({path:"screenshots/googless.png"})
let time=new Date().getTime()
await page.screenshot({path:`screenshots/googless_${time}.png`})

})