import {test,expect} from "@playwright/test"
import path from "path"
import fs from "fs"

test.only("wait for event-filedownload",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
    await page.locator("#writeArea").fill("I am downloading a file")
    let [downloadfile]=await Promise.all([
        page.waitForEvent("download"),
        page.locator("#downloadButton").click()
    ])
    console.log(await downloadfile.path());
    console.log(downloadfile.suggestedFilename());
    

    // //* how to store file in download folder
    // let downloadfolder="C:/Users/Jayakrishnan/Desktop/PlaywrightClass/Playwright/downloadfolder"
    // let filename=downloadfile.suggestedFilename()
    // await downloadfile.saveAs(path.join(downloadfolder,filename))
    //* how to store file in local system
    let downloadfolder="C:/Users/Jayakrishnan/Downloads/playwright notes"
    let filename=downloadfile.suggestedFilename()
    await downloadfile.saveAs(path.join(downloadfolder,filename))


    //*to read the Date
    let file=path.join(downloadfolder,filename)
    let data=fs.readFileSync(file,'utf-8')
    await expect(data).toContain("I am downloading a file")

    
})