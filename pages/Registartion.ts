import {Page,Locator} from "@playwright/test"

class Registration{
    page:Page;
    FirstName:Locator;
    LastName:Locator;
    Email:Locator;
    Male:Locator;
    Female:Locator;
    OtherGender:Locator;
    Mobile:Locator;
    DOB:Locator;
    Date:Locator;
    Year:Locator;
    Month:Locator;
    Subject:Locator;
    HobbiesSports:Locator;
    HobbiesReading:Locator;
    HobbiesMusic:Locator;
    FileUploadBtn:Locator;
    Address:Locator;
    State:Locator;
    City:Locator;
    SubmitBtn:Locator;

    constructor(page:Page){
        this.page=page
        this.FirstName=page.locator("#firstName")
        this.LastName=page.locator("#lastName")
        this.Email=page.locator("#userEmail")
        this.Male=page.locator("#gender-radio-1")
        this.Female=page.locator("#gender-radio-2")
        this.OtherGender=page.locator("#gender-radio-3")
        this.Mobile=page.locator("#userNumber")
        this.DOB=page.locator("#dateOfBirthInput")
        this.Year=page.locator(".react-datepicker__year-select")
        this.Month=page.locator(".react-datepicker__month-select")
        this.Date=page.locator(".react-datepicker__day")
        this.Subject=page.locator("#subjectsInput")
        this.HobbiesSports=page.locator("#hobbies-checkbox-1")
        this.HobbiesReading=page.locator("#hobbies-checkbox-2")
        this.HobbiesMusic=page.locator("#hobbies-checkbox-3")
        this.FileUploadBtn=page.locator("#uploadPicture")
        this.Address=page.locator("#currentAddress")
        this.State=page.locator("#state")
        this.City=page.locator("#city")
        this.SubmitBtn=page.locator("#submit")

    }

    async launchUrl(url:string){
        await this.page.goto(url)
    }

    async enterDetails(firstname:string,lastname:string,email:string){
        await this.FirstName.fill(firstname)
        await this.LastName.fill(lastname)
        await this.Email.fill(email)
    }
    async SelectGender(gender:string){
        if(gender === 'Male'){
        await this.Male.check();
        }
        else if(gender === 'Female'){
        await this.Female.check();
        }
        else if(gender === 'Other') {
        await this.OtherGender.check();
        }
    }
    async enterMobileNumber(mobile:string)
{
    await this.Mobile.fill(mobile)
}

async selectDOB(month:string,year:string){
    await this.DOB.click();
    await this.Year.selectOption({value:year})
    await this.Month.selectOption({label:month})
    await this.Date.first().click()
}
async selectSubject(subject:string){
    await this.Subject.fill(subject)
    await this.page.keyboard.press("Enter")
}
async selectHobbies(hobbies:string[]){
    for(let hobby of hobbies){
    if(hobby == 'Sports'){
    await this.HobbiesSports.check()
}
else if(hobby== 'Reading'){
    await this.HobbiesReading.check()
}
else if(hobby== 'Music'){
    await this.HobbiesMusic.check()
}
}}
async fileUpload(filetoupload:string){
    await this.FileUploadBtn.setInputFiles(filetoupload)
}
async enterCurrentAddress(address:string){
    await this.Address.fill(address)
}
    
async selectStateCity(state:string,city:string){
    await this.State.click()
    await this.page.getByText(state).click()

    await this.City.click()
    await this.page.getByText(city).click()
}

async submitForm(){
    await this.SubmitBtn.click()
}
}
export default Registration