import {Page,Locator, expect} from "@playwright/test"

class LoginPage{
    page:Page;
    username:Locator;
    password:Locator;
    loginbutton:Locator;
    constructor(page:Page){
        this.page=page;
        this.username=page.locator("#user-name");
        this.password=page.locator("#password");
        this.loginbutton=page.locator("#login-button")
    }
    async loginmethod(url:string,username:string,password:string){
        await this.page.goto(url)
        await this.username.fill(username)
        await this.password.fill(password)
        await this.loginbutton.click()
        await expect(this.page).toHaveURL("https://www.saucedemo.com/inventory.html")
    }

}
export default LoginPage