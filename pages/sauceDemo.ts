import { Page,Locator, expect } from "@playwright/test";

class E2eSauceDemo{
    page:Page;
    username:Locator;
    password:Locator;
    loginBtn:Locator;
    addToCartBtn:Locator;
    filter:Locator;
    cartBtn:Locator;
    checkoutBtn:Locator;
    firstName:Locator;
    lastName:Locator;
    postalCode:Locator;
    continueCheckoutBtn:Locator;
    finishCheckoutBtn:Locator;
    assertionText:Locator;
    menuBtn:Locator;
    logoutBtn:Locator

    constructor(page:Page){
        this.page=page
        this.username=page.locator("#user-name");
        this.password=page.locator("#password");
        this.loginBtn=page.locator("#login-button")
        this.addToCartBtn=page.locator("//button[text()='Add to cart']")
        this.filter=page.locator(".product_sort_container")
        this.cartBtn=page.locator(".shopping_cart_link")
        this.checkoutBtn=page.locator("#checkout")
        this.firstName=page.locator("#first-name")
        this.lastName=page.locator("#last-name")
        this.postalCode=page.locator("#postal-code")
        this.continueCheckoutBtn=page.locator("#continue")
        this.finishCheckoutBtn=page.locator("#finish")
        this.assertionText=page.locator("//h2")
        this.menuBtn=page.locator("#react-burger-menu-btn")
        this.logoutBtn=page.locator("#logout_sidebar_link")
    }

    async loginMethod(url:string,username:string,password:string,homeurl:string){
        await this.page.goto(url)
        await this.username.fill(username)
        await this.password.fill(password)
        await this.loginBtn.click()
        await expect(this.page).toHaveURL(homeurl)

    }
    async logoutMethod(){
        await this.menuBtn.click()
        await this.logoutBtn.click();
    }
    async addToCart(cartUrl:string){
        await this.addToCartBtn.first().click()
        await this.cartBtn.click();
        await expect(this.page).toHaveURL(cartUrl)
    }
    async addLowesttoCart(condition:string){
       await this.filter.selectOption({label:condition}) 
       await this.addToCartBtn.first().click()
    }
    async checkoutProduct(firstName:string,lastname:string,postalCode:string){
        await this.checkoutBtn.click()
        await this.firstName.fill(firstName)
        await this.lastName.fill(lastname)
        await this.postalCode.fill(postalCode)
        await this.continueCheckoutBtn.click()
        await this.finishCheckoutBtn.click()
        
    }
}
export default E2eSauceDemo