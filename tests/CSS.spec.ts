import {test} from "@playwright/test"

test("cssselector",async({page})=>{
    await page.goto("https://www.saucedemo.com/")

    //#id,tagname+#id
    await page.locator("#user-name").fill("standard_user")
    // await page.locator("input#user-name").fill("standard_user")

    //Attribute oor tagname+attribute
    await page.locator("[name='password']").fill("secret_sauce")
    // await page.locator("input[name='password]").fill("secret_sauce")

    //
    await page.locator("input[class='.submit']").click()
    // await page.locator("input[]").click())
})