import {test,expect} from "@playwright/test"
import path from 'path'
import data from '../testdata/AssignmentData.json'

test("Assignment1",async({page})=>{

await page.goto(data.url)
await page.waitForLoadState('load')
await page.locator("#firstName").fill(data.firstName)
await page.locator("#lastName").fill(data.lastName)
await page.locator("#userEmail").fill(data.email)

let genderloc=`//input[@value='${data.gender}']`
console.log(genderloc);

await page.locator(genderloc).check()
// if(data.gender == 'Male'){
//     await page.locator("//input[@value='Male']").check();
// }
// else if(data.gender == 'female'){
//     await page.locator("//input[@value='Female']").check();
// }
// else{
//     await page.locator("//input[@value='Other']").check();
// }
await page.locator("#userNumber").fill(data.mobile)

await page.locator("#dateOfBirthInput").click()
await page.locator(".react-datepicker__year-select").selectOption({value:data.Year})
await page.locator(".react-datepicker__month-select").selectOption({label:data.Month})
await page.locator(`//div[text()='${data.date}']`).nth(1).click()
await page.locator("#subjectsInput").fill(data.Subjects)
await page.keyboard.press("Enter")

for(let h of data.Hobbies){
    if(h == 'Sports'){
    await page.locator("//input[@value='1']").check()
}
else if(h== 'Reading'){
    await page.locator("//input[@value='2']").check()
}
else {
    await page.locator("//input[@value='3']").check()
}

}


await page.locator("#uploadPicture").setInputFiles(data.file)
await page.locator("#currentAddress").fill(data.address)

await page.locator("#state").click()
await page.getByText(data.State).click()

await page.locator("#city").click();
await page.getByText(data.City).click()

await page.locator("#submit").click()
})