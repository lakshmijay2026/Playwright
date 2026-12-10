import {test,expect} from '@playwright/test'

test("testcase 1",async({page})=>{
    await page.goto("https://automationexercise.com/products")
    await page.locator("//div[@class='product-image-wrapper']").first().hover();
    await  page.locator('.add-to-cart').first().click()
    let popup=await page.locator(".modal-content")
   expect(popup).toBeVisible()

    await expect(popup).toContainText("Your product has been added to cart.")

    await page.waitForTimeout(3000)
})

test("testcase 2",async({page})=>{
    await page.goto("https://www.easemytrip.com")
    await page.locator("#eva_closeBtn").click()
    await page.locator("#Oneway").click();
    await expect(page.locator(".calendar-container")).toBeVisible();
    while(!((await page.locator(".month-labels").innerText()).includes("FEBRUARY 2027"))){        
        await page.locator("#Nxtbtn").click()
        console.log(await page.locator(".month-labels").innerText())
    }
    await page.locator("//span[text()=3][1]").nth(1).click()
    await page.waitForTimeout(3000)
    
})

test("testcase 3",async({page})=>{
    await page.goto("https://www.google.com")
    await page.locator("#ti6dpd").fill("playw")
    let allsuggestion=await page.locator("//div[@role='presentation']").all();
    //console.log(allsuggestion);
    for (let sug of allsuggestion){
        let text=await sug.textContent()
        if(text?.includes("wright")){
            await sug.click();
        }
        break;
    }
    let url=await page.url()
    expect(url).toContain('playwright')
    await page.waitForTimeout(4000)   

})



test("testcase 4",async({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com")
    await page.locator("//input[@name='username']").fill('Admin')
    await page.locator("//input[@name='password']").fill('admin123')
    await page.locator("//button[text()=' Login ']").click()
    await page.waitForTimeout(2000)
    await expect(page).toHaveURL(/dashboard/)
    // expect(await page.url()).toMatch(/dashboard/)
    await page.locator("//span[text()='PIM']").click();
    await page.locator("//button[text()=' Add ']").click();
    await page.locator("//input[@name='firstName']").fill('lakshmi');
    await page.locator("//input[@name='lastName']").fill('m');
    await page.locator("//button[text()=' Save ']").click();
    await page.waitForTimeout(5000)
    await expect(page).toHaveURL(/viewPersonalDetails/)
    // expect(await page.url()).toContain("viewPersonalDetails")
    await page.locator("//a[text()='Employee List']").click();
    await page.locator("//label[text()='Employee Name']/../..//input[@placeholder='Type for hints...']").fill('lakshmi');
    await page.locator("//button[text()=' Search ']").click();
    // let table=await page.locator("//div[@class='oxd-table']/..")
    //await expect(table).toBeVisible();
    let row=await page.locator("//div[@role='row']")
    let count=await page.locator("//div[@role='row']").count()
    let data=await row.allTextContents()
    // let name=await page.locator("//div[@class='oxd-table-card']/..")
    for(let i=1;i<count;i++){
        let txt=await row.nth(i).innerText();
        if(txt.includes('lakshmi')){
            console.log(("data found"));
            break
        }

    }

    await page.locator(".oxd-userdropdown-icon").click();
    await page.locator("//a[text()='Logout']").click();
    await page.waitForTimeout(3000)
})