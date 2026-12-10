import {test,expect} from "@playwright/test"
import path from "path"

test("fileupload",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    
// await page.waitForTimeout(2000)
// //* from local folder-single file
// await page.locator("#singleFileInput").setInputFiles("C:/Users/Jayakrishnan/Downloads/playwright notes/3.Commands.pdf")
// await page.locator("//button[text()='Upload Single File']").click()
// await expect(page.locator("#singleFileStatus")).toContainText("3.Commands.pdf")
// //* from local folder-multiple file
// await page.locator("#multipleFilesInput").setInputFiles(["C:/Users/Jayakrishnan/Downloads/playwright notes/3.Commands.pdf","C:/Users/Jayakrishnan/Downloads/playwright notes/2.Fixture.pdf"])
// await page.locator("//button[text()='Upload Multiple Files']").click()
// await expect(page.locator("#multipleFilesStatus")).toHaveText(/3\.Commands\.pd[\s\S]*2\.Fixture\.pdf/)

// //*from project- single file
// await page.locator("#singleFileInput").setInputFiles([path.join(__dirname,"../upload/newfile.txt")])
// await page.locator("//button[text()='Upload Single File']").click()
// await expect(page.locator("#singleFileStatus")).toContainText("newfile.txt")


//*from project- multiple file
await page.locator("#multipleFilesInput").setInputFiles([path.join(__dirname,"../upload/newfile.txt"),path.join(__dirname,"../upload/secondfile.txt")])
await page.locator("//button[text()='Upload Multiple Files']").click()
await expect(page.locator("#multipleFilesStatus")).toHaveText(/newfile\.txt[\s\S]*secondfile\.txt/)


})