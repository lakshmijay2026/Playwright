import {expect,test} from "@playwright/test"
import data from "../testdata/saudeDemoData.json"
import E2eSauceDemo from "../pages/sauceDemo"

test.beforeEach(async({page})=>{
    let lp=new E2eSauceDemo(page)
    await lp.loginMethod(data.url,data.username,data.password,data.HomeUrl)
})

test.afterEach(async({page})=>{
    let lp=new E2eSauceDemo(page)
    await lp.logoutMethod()
})

test("SauceDemo-E2E",async({page})=>{
    let lp=new E2eSauceDemo(page)
    await lp.addToCart(data.CartUrl)
    await lp.checkoutProduct(data.FirstName,data.LastName,data.PostaCode)
    await expect(await lp.assertionText).toHaveText(data.AssertionData)
})

test("AddLowesttoCart",async({page})=>{
    let lp=new E2eSauceDemo(page)
    await lp.addLowesttoCart(data.filter)
})

