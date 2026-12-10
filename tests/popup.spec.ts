import {test,expect} from "@playwright/test"

test("dialog box",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    page.on("dialog",(dialog)=>{
        console.log((dialog.type()));
        console.log(dialog.message());
        if(dialog.type()==="alert"){
            expect(dialog.message()).toContain("I am an alert box!")
            dialog.accept()
        }
        else if (dialog.type()==="confirm"){
            expect(dialog.message()).toContain("Press a button!")
            dialog.accept()
        }
        else if (dialog.type()==="prompt"){
            expect(dialog.message()).toContain("Please enter your name:")
            expect(dialog.defaultValue()).toContain("Harry Potter")
            dialog.accept("Lakshmi")
        }
        
    })

    //simple alert
    // await page.locator("#alertBtn").click()
    // await page.waitForTimeout(2000)

    // //confirm alert
    // await page.locator("#confirmBtn").click()
    // await expect(page.locator("#demo")).toContainText("You pressed OK!")
    // await page.waitForTimeout(2000)

    // //prompt alert
    await page.locator("#promptBtn").click()
    await expect(page.locator("#demo")).toContainText("Hello Lakshmi! How are you today?")

    await page.waitForTimeout(2000)

    })


    test.only("dialog box2",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    page.once("dialog",(dialog)=>{
        console.log((dialog.type()));
        console.log(dialog.message());
        if(dialog.type()==="alert"){
            expect(dialog.message()).toContain("I am an alert box!")
            dialog.accept()
        }
        else if (dialog.type()==="confirm"){
            expect(dialog.message()).toContain("Press a button!")
            dialog.accept()
        }
        else if (dialog.type()==="prompt"){
            expect(dialog.message()).toContain("Please enter your name:")
            expect(dialog.defaultValue()).toContain("Harry Potter")
            dialog.accept("Lakshmi")
        }
        
    })

    // simple alert
    await page.locator("#alertBtn").click()
    await page.waitForTimeout(2000)

    //confirm alert
    await page.locator("#confirmBtn").click()
    await expect(page.locator("#demo")).toContainText("You pressed Cancel!")
    await page.waitForTimeout(2000)

    //prompt alert
    await page.locator("#promptBtn").click()
    await expect(page.locator("#demo")).toContainText("User cancelled the prompt.")

    await page.waitForTimeout(2000)

    })