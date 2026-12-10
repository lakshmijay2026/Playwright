import {test,expect} from "@playwright/test"
test.use({actionTimeout:20000})
test("autowait",async({page})=>{

//page.setDefaultTimeout(20000)   
    await page.goto("https://www.saucedemo.com/")

    
    await page.locator("#user-name").fill("standard_user")
    await page.locator("[name='password']").fill("secret_sauce")
   
    await page.locator("input[class='.submit']").click({timeout:40000})

    
})
test("autowait1",async({page})=>{

  
    await page.goto("https://www.saucedemo.com/")
    await page.waitForTimeout(20000)
    
    await page.locator("#user-name").fill("standard_user")
    await page.locator("[name='password']").fill("secret_sauce")
   
    await page.locator("input[class='.submit']").click({timeout:40000})

    
})

test.only("autowait 2",async({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page.locator("//input[@name='username']").fill("Admin")
    await page.locator("//input[@name='password']").fill("admin123")
    await page.waitForTimeout(20000)
    await page.locator("//button[@type='submit']").click() 
})
test("hardcoded",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator("input#twotabsearchtextbox").fill("shoes")
    await page.waitForTimeout(20000)
    let textsuggestion:string[]=await page.locator("//div[@role='row']").allInnerTexts();
    console.log(textsuggestion);
    


})