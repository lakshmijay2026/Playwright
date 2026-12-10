import {expect,test} from "@playwright/test"
import path from 'path'
import fs from 'fs'
import data from "../testdata/PracticeData.json"
import loc from "../pages/PracticePom"
import MultipleDropDown from "../pages/PracticePom"

test("alert",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    
    page.once("dialog",(dialog)=>{
        console.log(dialog.type());
        console.log(dialog.message());
        expect(dialog.message()).toContain("I am an alert box!")
        dialog.accept();

    })
    await page.locator("#alertBtn").click();
    await page.waitForTimeout(2000)

})
test("confirm",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    
    page.once("dialog",(dialog)=>{
        console.log(dialog.type());
        console.log(dialog.message());
        console.log(dialog.page())
        dialog.accept()
     
    })
    await page.locator("#confirmBtn").first().click()
    await expect(await page.locator("#demo")).toContainText("You pressed OK!")
    await page.waitForTimeout(2000)
})

test("alert and confirm",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    
    page.on("dialog",(dialog)=>{
        console.log(dialog.type());
        console.log(dialog.message());
        // console.log(dialog.page())
        dialog.accept()
     
    })
    await page.locator("#confirmBtn").first().click()
    await expect(await page.locator("#demo")).toContainText("You pressed OK!")
    await page.waitForTimeout(2000)

    await page.locator("#alertBtn").click();
    await page.waitForTimeout(2000)

})


test("Prompt",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    page.on("dialog",(dialog)=>{
     console.log(dialog.type())
     console.log(dialog.message())
        console.log(dialog.defaultValue());
        dialog.accept("Lakshmi")
        
    })
    await page.locator("#promptBtn").click();
    await page.waitForTimeout(2000)
    await expect(page.locator("#demo")).toContainText("Hello Lakshmi! How are you today?")
        
})


test("new tab",async({browser})=>{
    let context=await browser.newContext()
    let parentpage=await context.newPage()
    await parentpage.goto("https://testautomationpractice.blogspot.com/")
    let [childTab]=await Promise.all([
        context.waitForEvent('page'),
    parentpage.locator("//button[text()='New Tab']").click()
    
    ])
    console.log(childTab.url());
    
await expect(childTab).toHaveURL("https://www.pavantestingtools.com/")
    

})

test("new window",async({browser})=>{

    let context=await browser.newContext()
    let parentPage=await context.newPage()
    await parentPage.goto("https://testautomationpractice.blogspot.com/")

    let [childPage]=await Promise.all([
        parentPage.waitForEvent('popup'),
        parentPage.locator("#PopUp").click()   
          
    ])
await childPage.waitForTimeout(5000)
    console.log(childPage.url());
    let allpages=context.pages()
    // console.log(allpages);
    
    console.log(allpages.length);
    console.log(allpages[0].url());
    console.log(allpages[1].url());
    console.log(allpages[2].url());
//    await allpages[1].close()
   
    await childPage.waitForTimeout(5000)

    for (const pw of allpages){
        if(pw.url().includes("https://www.selenium.dev/")){
            await pw.setViewportSize({width:1366,height:768})
            await pw.locator("//a[@class='selenium-button selenium-green-on-white text-uppercase fw-bold']").click()
        }
    }
    
    await childPage.waitForTimeout(5000)
})

test("fileupload",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/fileUpload?sublist=0")
    await page.locator("#resume").setInputFiles("C:/Users/Jayakrishnan/Downloads/playwright notes/html.pdf")
    await page.waitForTimeout(2000)
    await page.locator("//a[text()='Multiple select']").click()
    await page.waitForLoadState('domcontentloaded')
    await page.locator("#fileInput").setInputFiles([path.join(__dirname,"../upload/newfile.txt"),path.join(__dirname,"../upload/secondfile.txt")])
    await page.waitForTimeout(2000)
}
)

test("filedownload",async({page})=>{
    await page.goto("https://demoqa.com/upload-download")
    let [downloadfile]=await Promise.all([
    page.waitForEvent('download'),
    page.locator("#downloadButton").click()])
   console.log(await downloadfile.path());
   console.log(await downloadfile.suggestedFilename())
        let downloadfolder="C:/Users/Jayakrishnan/Desktop/PlaywrightClass/Playwright/downloadfolder"
        let filename=await downloadfile.suggestedFilename()
        await downloadfile.saveAs(path.join(downloadfolder,filename))
let filedata=fs.readFileSync(filename,'utf-8')
console.log(filedata);
   
})

test("Notification",async({browser})=>{
    // let context=await browser.newContext({
    //     permissions:['notifications']
    // })
    // await context.clearPermissions()
    let context=await browser.newContext()
    let page=await context.newPage()
    await page.goto("https://demoapps.qspiders.com/ui/browserNot?sublist=0")
    await page.locator("#browNotButton").click()
    await page.waitForTimeout(3000)
    let status=await page.evaluate(()=>{
        return Notification.requestPermission()
    })
    console.log(status);
  
})

test("authenitcation",async({browser})=>{
    let context=await browser.newContext({
        httpCredentials:{
            username:"admin",
            password:"admin"
        }
    })
    let page=await context.newPage();
    await page.goto("https://the-internet.herokuapp.com/basic_auth")

})

test("dropdowns",async({page})=>{
    await page.goto("https://www.globalsqa.com/demo-site/select-dropdown-menu/")
    await page.locator("//select").selectOption('Albania')
    await page.locator("//select").selectOption({index:1})
    await page.waitForTimeout(3000)
})

test.only("multiselect dropdown",async({page})=>{
    let  mdd=new MultipleDropDown(page)
    await mdd.launchUrl(data.url,data.val.length,data.val)
    

})