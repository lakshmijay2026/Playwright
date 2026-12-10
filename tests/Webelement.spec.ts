import {Locator, test} from "@playwright/test"


test("fill",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/gift-cards")
    await page.locator("input#small-searchterms").fill("mobile")
    await page.waitForTimeout(2000)
    await page.locator("input#small-searchterms").fill("hello")
    await page.waitForTimeout(2000)
})
test("type",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/gift-cards")
    await page.locator("input#small-searchterms").type("mobile")
    await page.waitForTimeout(4000)
    await page.locator("input#small-searchterms").type("hello")
    await page.waitForTimeout(2000)
})
test("clear and click",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/gift-cards")
    await page.locator("input#small-searchterms").type("mobile")
    await page.waitForTimeout(3000)
    await page.locator("input#small-searchterms").clear();
    await page.waitForTimeout(3000)
    await page.locator("input#small-searchterms").fill("hello")
    await page.waitForTimeout(2000)
})
test("inner text",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com")
    // let text:string=await page.locator("//a[text()='$25 Virtual Gift Card']")
    // console.log(text);
    let alttext:Locator=await page.locator(".product-title")
    //console.log(await alttext.nth(2).innerText());
    let count=await alttext.count();
    for(let i=0;i<count;i++)
    console.log(await alttext.nth(i).innerText());
    


})
test("text content",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com")
    let alttext:Locator=await page.locator(".product-title")
    let count=await alttext.count();
    for(let i=0;i<count;i++)
    console.log(await alttext.nth(i).textContent());
    


})

test("allinnertext",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com")
    let alttext:string[]=await page.locator(".product-title").allInnerTexts()
    console.log(alttext);
    
})
test("alltextcontent",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com")
    let alttext:string[]=await page.locator(".product-title").allTextContents()
    console.log(alttext);
    
})
test("inputvalue",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com")
    let textfield=await page.locator("input#small-searchterms")
    await textfield.fill("hello")
    console.log(await textfield.inputValue());
})
test("getattribute",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com")
    let textfield=await page.locator("input#small-searchterms")
    console.log(await textfield.getAttribute("type"));
    console.log(await textfield.getAttribute("class"));
    console.log(await textfield.getAttribute("id"));
})
test("all",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com")
    let alttext:Locator[]=await page.locator(".product-title").all()
    for(let a of alttext){
        console.log(await a.innerText());
        
    }
    
})

test("assignment1-print all visible text of link using innertext without all",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com")
    let alttext:Locator=await page.locator("//a")
    let count=await alttext.count()
    for(let i=0;i<count;i++){
        console.log(await alttext.nth(i).innerText());
        
    }
    
})
test("assignment2-locate all add to cart button and perform add to cart",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
   await page.locator("#user-name").fill("standard_user")
   await page.locator("[name='password']").fill("secret_sauce")
   await page.locator("#login-button").click()
   let alttext:Locator[]=await page.locator(".btn_inventory").all()
   for(let a of alttext){
        await a.click();
    }
})
test("assignment3-print visible text only last 2 products",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com")
    let title=await page.locator(".product-title") //can use poistion() here also
    let count=await title.count();
    console.log(await count);
    console.log(await title.nth(count-1).innerText());
    console.log(await title.nth(count-2).innerText());
       
})
test("is visible",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
   await page.locator("#user-name").fill("standard_user")
   await page.locator("[name='password']").fill("secret_sauce")
   await page.locator("#login-button").click()
   let img=page.locator("[alt='Sauce Labs Backpack']")
   await page.waitForTimeout(3000)
   console.log(await img.isVisible());
   
   
})
test("isenabled",async({page})=>{
    await page.goto("https://www.instagram.com/")
   await page.locator("[name='email']").fill("lakshmi")
   await page.locator("[name='pass']").fill("123")
   let btn=await page.locator("[aria-label='Log In']")
   console.log(await btn.isEnabled());
})

test("isdisabled",async({page})=>{
    await page.goto("https://www.instagram.com/")
   await page.locator("[name='email']").fill("lakshmi")
   await page.locator("[name='pass']").fill("123")
   let btn=await page.locator("[aria-label='Log In']")
   console.log(await btn.isDisabled());
})

test("iseditable",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com")
    let textfield=await page.locator("input#small-searchterms")
    console.log(await textfield.isEditable());
    
})
test("check and uncheck",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    //radio
    await page.locator("#female").check();
    //checkbox
    await page.locator("#thursday").check();
    await page.locator("#monday").check();
    await page.waitForTimeout(3000)
    await page.locator("#thursday").uncheck();
    await page.locator("#monday").uncheck();
    await page.waitForTimeout(3000)
})
test("ischecked",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    //radio
    await page.locator("#female").check();
    console.log(await page.locator("#female").isChecked());
    
    await page.waitForTimeout(3000)
})
test("waitfor",async({page})=>{
   await page.goto("https://www.saucedemo.com/")
   await page.locator("#user-name").fill("standard_user")
   await page.locator("[name='password']").fill("secret_sauce")
   await page.locator("#login-button").click()
   let img=page.locator("[alt='Sauce Labs Backpack']")
   await page.locator("[alt='Sauce Labs Backpack']").waitFor()//default it will be state=visible and timeout =30sec
   await page.locator("[alt='Sauce Labs Backpack']").waitFor({state:'visible',timeout:1000})
   console.log(await img.isVisible());
   
   
})
test.only("assignment- check all checkboxes and uncheck wednesday and thursday",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    let chebk=await page.locator("//label[text()='Days:']/..//input[@class='form-check-input']")
    let count=await chebk.count();
    console.log(count);
    for (let i=0;i<count;i++){
        await chebk.nth(i).check()
    }
    
    await page.waitForTimeout(3000)
    
    await page.locator("#thursday").uncheck();
    await page.locator("#wednesday").uncheck();
    await page.waitForTimeout(3000)
})
