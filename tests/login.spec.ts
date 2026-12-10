import {test,expcet} from "@playwright/test"
import LoginPage from "../pages/loginPage"
import data from "../testdata/Singlesetdata.json"
import dotenv from "dotenv"

dotenv.config({override:true})

test.only("login using env file",async({page})=>{
    let lp=new LoginPage(page);
    await page.goto(process.env.URL!)
    await lp.username.fill(process.env.USERNAME!)
    await lp.password.fill(process.env.PASSWORD!)
    await lp.loginbutton.click()

})

test("login+pom",async({page})=>{
    let lp=new LoginPage(page);
    await page.goto("https://www.saucedemo.com/")
    await lp.username.fill("standard_user")
    await lp.password.fill("secret_sauce")
    await lp.loginbutton.click()

})

test("login+pom+dt",async({page})=>{
    let lp=new LoginPage(page)
    await page.goto(data.url)
    await lp.username.fill(data.username)
    await lp.password.fill(data.password)
    await lp.loginbutton.click()
})

test("login+pommethod+dddt",async({page})=>{
    let lp=new LoginPage(page)
    await lp.loginmethod(data.url,data.username,data.password)
})