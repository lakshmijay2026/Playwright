import {test} from "@playwright/test"
import resgister from "../pages/Registartion"
import data from "../testdata/AssignmentData.json"
import Registration from "../pages/Registartion"

test("Registration using POM and Data",async({page})=>{
    let r=new Registration(page)
    await r.launchUrl(data.url)
    await r.enterDetails(data.firstName,data.lastName,data.email)
    await r.SelectGender(data.gender)
    await r.enterMobileNumber(data.mobile)
    await r.selectDOB(data.Month,data.Year)
    await r.selectSubject(data.Subjects)
    await r.selectHobbies(data.Hobbies)
    await r.fileUpload(data.file)
    await r.enterCurrentAddress(data.address)
    await r.selectStateCity(data.State,data.City)
    await r.submitForm()
})