import {Page,Locator} from "@playwright/test"

class MultipleDropDown{
    page:Page;
    multipledd:Locator

    constructor(page:Page){
        this.page=page
        this.multipledd=page.locator("#multiple-select-input")
    }
    async launchUrl(url:string,length:number,val:string[]){
        await this.page.goto(url)
        for(let i=0;i<length;i++){
        await this.multipledd.selectOption({label:val[i]})
        }
    }

}

export default MultipleDropDown