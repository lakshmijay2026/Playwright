import {test,expect} from "@playwright/test"
import data from "../testdata/Singlesetdata.json"
import multipleData from "../testdata/multipleSetData.json"
import validInvalid from "../testdata/validInvalidData.json"

// test("singlesetofdata",async({page})=>{
//     console.log(data.url);
//     console.log(data.username);
//     console.log(data.password);
//     console.log(data.Assertion);
    
// })
// test("saucedemologinwithsinglesetofdata",async({page})=>{
//     await page.goto(data.url);
//     await page.locator("#user-name").fill(data.username);
//     await page.locator("#password").fill(data.password);
//     await page.locator("#login-button").click()
//     await expect(page).toHaveURL(data.Assertion);
    
// })


// for(const d of multipleData){
// test(`multipldata ${d.id}`,()=>{
//     console.log(d.url);
//     console.log(d.username);
//     console.log(d.password);
//     console.log(d.Assertion);
    
// })
// }
// for(const d of multipleData){
// test(`saucedemologinwithmultiplofdata ${d.id}`,async({page})=>{
//     await page.goto(d.url);
//     await page.locator("#user-name").fill(d.username);
//     await page.locator("#password").fill(d.password);
//     await page.locator("#login-button").click()
//     await expect(page).toHaveURL(d.Assertion);
// })
// }

test.describe("valid and invalid",()=>{
for(const v of validInvalid.valid){
    test(`saucelabloginwithvalid ${v.id}`,async({page})=>{
    await page.goto(v.url);
    await page.locator("#user-name").fill(v.username);
    await page.locator("#password").fill(v.password);
    await page.locator("#login-button").click()
    await expect(page).toHaveURL(v.Assertion);        
    })
}
for(const i of validInvalid.invalid){
    test(`saucelabloginwithinvalid ${i.id}`,async({page})=>{
    await page.goto(i.url);
    await page.locator("#user-name").fill(i.username);
    await page.locator("#password").fill(i.password);
    await page.locator("#login-button").click()
    await expect(page).toHaveURL(i.Assertion);        
    })  
}  
})