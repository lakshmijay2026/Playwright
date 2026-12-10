import {test,expect} from "@playwright/test"

test("without Assertion",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
let actualresult=page.url()
let expectedurl="https://demowebshop.tricentis.com/"
if(actualresult==expectedurl){
    console.log("pass");
    
}
else
    console.log("fail");
    
})




test("Autoretrying Assertion",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")

//tohaveurl
await expect(page).toHaveURL("https://demowebshop.tricentis.com/")

//tohavetitle
await expect(page).toHaveTitle("Demo Web Shop")

//tobevisible
let logo=page.locator("[alt='Tricentis Demo Web Shop']")
await expect(logo).toBeVisible();

//tohavetitle
let textfilled=page.locator("input#small-searchterms")
await textfilled.fill("lakshmi")
await expect(textfilled).toHaveValue("lakshmi")

//tohavetext
await expect(page.locator("//a[.='$25 Virtual Gift Card']")).toHaveText("$25 Virtual Gift Card")

//tocontain

await expect(page.locator("//a[.='$25 Virtual Gift Card']")).toContainText("$25 Virtual Gift Card")

//tohavescreenshot
await expect(page).toHaveScreenshot("demo.png")

})



test("non-retrying assertion",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    let urlofapp=page.url()
    expect(urlofapp).toBe("https://demowebshop.tricentis.com/")

    let titleofapp=await page.title();
    expect(titleofapp).toBe("Demo Web Shop")

    let text=await page.locator("//a[.='$25 Virtual Gift Card']").textContent()
    expect(text).toBe("$25 Virtual Gift Card")

    expect(urlofapp).toContain("demowebshop")

    expect(urlofapp).toMatch(/demowebshop/)

    let count=await page.locator("//a").count()
    expect(count).toBeGreaterThan(10)

    let name=10
    expect(name).toBeTruthy()

    let status
    expect(status).toBeFalsy();

})


test("negative assertion",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    let urlofapp=page.url()
    expect(urlofapp).not.toBe("https://testautomationpractice.blogspot.com/")

    let titleofapp=await page.title();
    expect(titleofapp).not.toBe("Instagram")

    expect(urlofapp).not.toContain("insta")

    expect(urlofapp).not.toMatch(/insta/)

})

test("soft assertion",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    let urlofapp=page.url()
    expect.soft(urlofapp).toBe("https://testautomationpractice.blogspot.com/")

    let titleofapp=await page.title();
    expect.soft(titleofapp).toBe("Instagram")

    expect.soft(urlofapp).toContain("insta")

    expect.soft(urlofapp).toMatch(/demowebshop/)

})
test("assignment-Assertion",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.locator("#user-name").fill("standard_user")
    await page.locator("#password").fill("secret_sauce")
    await page.locator("#login-button").click()
    let urlofapp=page.url()
    expect.soft(urlofapp).toMatch(/inventory/)
    
    await page.locator("#add-to-cart-sauce-labs-backpack").click();
    await page.locator(".shopping_cart_link").click();
    let urlofcartpage=await page.url()
    expect.soft(urlofcartpage).toMatch(/cart/)

    await page.locator("#checkout").click();
    let urlofcheckoutpage=await page.url()
    expect.soft(urlofcheckoutpage).toMatch(/checkout/)
  
})
test.only("custom message",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")

    //tohaveURL = only exact match .not partial match
    await expect(page,"Page url is incorrect").toHaveURL("https://demowebshop.tricentis.com/")

 
    //tohaveTitle = only exact Title .not partial Title
    await expect(page,"Page title is incorrect").toHaveTitle("Demo Shop",{timeout:2000})
    
    let text=await page.getByRole("link",{name:"Register"}).textContent()
    expect(text,"text is not matching").toBe("Register")

})
