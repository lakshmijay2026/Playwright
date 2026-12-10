import { Expect,test,Locator, expect } from "@playwright/test";

// test("getByAltText",async({page})=>{
//     await page.goto("https://demowebshop.tricentis.com/")
//     let logo:Locator=await page.getByAltText("Tricentis Demo Web Shop",{exact:true})
//     await expect(logo).toBeVisible()
// })
// test("getByText",async({page})=>{
//     await page.goto("https://demowebshop.tricentis.com/")
//     let text:Locator=await page.getByText("Featured products",{exact:true})
//     await expect(text).toBeVisible()
// })

test("getByRole",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    await page.getByRole("link",{name:'Register'}).click();
    await page.getByRole("radio",{name:"Female",exact:true}).click();
    await page.getByRole("textbox",{name:"First name:"}).fill("Lakshmi") 
    await page.getByRole("textbox",{name:"Last name:"}).fill("Mallika")
    await page.getByRole("textbox",{name:"Email:"}).fill("lakshmi@gmail.com")
    await page.getByRole("textbox",{name:"Password:",exact:true}).first().fill("abcd")
    await page.getByRole("textbox",{name:"Confirm password:",exact:true}).fill("abcd")
    await page.getByRole("button",{name:"Register"}).click()
    await page.pause();
})
test("getByLabel",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    await page.getByRole("link",{name: "Log in"}).click()
    await page.getByLabel("Email:").fill("lakshmi@gmail.com")
    await page.getByLabel("Password:").fill("123456")
    await page.waitForTimeout(2000)
})
test("getByplaceholder",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.getByPlaceholder("Search Amazon.in").fill("Kajal")
    await page.waitForTimeout(2000)
})
test("getByTitle",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    await page.getByTitle("Show details for Build your own cheap computer").first().click()
    await page.waitForTimeout(2000)

})

test.only("getByTestId",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.getByTestId("username").fill("lakshmi")
    await page.waitForTimeout(2000)

})