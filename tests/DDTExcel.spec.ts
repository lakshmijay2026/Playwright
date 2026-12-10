import {test,expect} from "@playwright/test"
import path from 'path'
import excel from "exceljs"

// test("singledata-excel",async({page})=>{
//     let book= new excel.Workbook();
//     await book.xlsx.readFile(path.join(__dirname,"../testdata/data.xlsx"))
//     let sheet=book.getWorksheet("singledata")
//     let url=sheet!.getRow(2).getCell(1).toString()
//     let username=sheet!.getRow(1).getCell(2).toString()
//     let password=sheet!.getRow(1).getCell(3).toString()
//     console.log(url);
//     console.log(username);
//     console.log(password);
    
// })
// test("singledata-excel-login",async({page})=>{
//     let book= new excel.Workbook();
//     await book.xlsx.readFile(path.join(__dirname,"../testdata/data.xlsx"))
//     let sheet=book.getWorksheet("singledata")
//     let url=sheet!.getRow(2).getCell(1).toString()
//     let username=sheet!.getRow(2).getCell(2).toString()
//     let password=sheet!.getRow(2).getCell(3).toString()
//     await page.goto(url)
//     await page.locator("#user-name").fill(username)
//     await page.locator("#password").fill(password)
//     await page.locator("#login-button").click()
    
// })

// const totalrow=4
// for(let row=2;row<=totalrow;row++){
// test(`multiple-excel ${row}`,async({page})=>{
//     let book= new excel.Workbook();
//     await book.xlsx.readFile(path.join(__dirname,"../testdata/data.xlsx"))
//     let sheet=book.getWorksheet("multipledata")
//     let url=sheet!.getRow(row).getCell(1).toString()
//     let username=sheet!.getRow(row).getCell(2).toString()
//     let password=sheet!.getRow(row).getCell(3).toString()
//     console.log(sheet!.actualRowCount)
//     console.log(url);
//     console.log(username);
//     console.log(password);
    
//     // await page.goto(url)
//     // await page.locator("#user-name").fill(username)
//     // await page.locator("#password").fill(password)
//     // await page.locator("#login-button").click()
    
// })}
const totalrow=4
for(let row=2;row<=totalrow;row++){
test(`multiple-excel ${row}`,async({page})=>{
    let book= new excel.Workbook();
    await book.xlsx.readFile(path.join(__dirname,"../testdata/data.xlsx"))
    let sheet=book.getWorksheet("multipledata")
    let url=sheet!.getRow(row).getCell(1).toString()
    let username=sheet!.getRow(row).getCell(2).toString()
    let password=sheet!.getRow(row).getCell(3).toString()

    
    await page.goto(url)
    await page.locator("#user-name").fill(username)
    await page.locator("#password").fill(password)
    await page.locator("#login-button").click()
    
})}


//* writing back to excel file

test("write data to excel",async({page})=>{
    let book=new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname,"../testdata/data.xlsx"))
    let sheet=book.getWorksheet("sheet1")
    if(!sheet){
        sheet = book.addWorksheet("sheet1")
    }
    sheet!.getRow(1).getCell(1).value="playwright"
    await book.xlsx.writeFile(path.join(__dirname,"../testdata/data.xlsx"))
})

test.only("write data to excel from application",async({page})=>{
    let book=new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname,"../testdata/data.xlsx"))
    let sheet=book.getWorksheet("sheet2")
    if(!sheet){
        sheet = book.addWorksheet("sheet2")
    }
    await page.goto("https://www.amazon.in/")
    await page.locator("#twotabsearchtextbox").fill("books")
    await page.locator("//div[@role='row']").first().waitFor() //* all inner text doesnot have autowait.so we are giving explicit wait here. if we dont give first it will throw error.give wait to avoid flakiness
    let data=await page.locator("//div[@role='row']").allInnerTexts()
    for (let i=0;i<data.length;i++){
        sheet.getRow(i+1).getCell(1).value=data[i]  //*because row starts from 1,we give i+1.initial value of i is 0 
    }
    await book.xlsx.writeFile(path.join(__dirname,"../testdata/data.xlsx"))
})