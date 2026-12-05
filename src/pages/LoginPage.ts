import{Page,Locator} from '@playwright/test';
import { BasePage } from './BasePage.js';

export class LoginPage extends BasePage
{
    private readonly Emailid:Locator
    private readonly Password:Locator
    private readonly forgetpasswordlink:Locator
    private readonly loginbtn:Locator
    private readonly logo:Locator
    private readonly errormessage:Locator

    constructor(page:Page)
    {
        super(page)
        this.Emailid = page.locator("#input-email");
        this.Password = page.locator("#input-password");
        this.forgetpasswordlink = page.locator(`(//a[text()="Forgotten Password"])[1]`);
        this.loginbtn = page.locator(`(//button[@type="submit"])[2]`);
        this.logo = page.locator("//img");
        this.errormessage = page.locator(".alert.alert-danger.alert-dismissible");
    }

    //public action method

    async gotologinpage()
    {
        await this.page.goto("en-gb?route=account/login")
    }

    async getloginpagetitle():Promise<string>
    {
       return await this.page.title()
    }

    async isforgetpasswordavailable():Promise<boolean>
    {
        return await this.forgetpasswordlink.isVisible()
    }

    async dologin(useremail:string,password:string)
    {
          await this.Emailid.fill(useremail);

          await this.Password.fill(password);

          await this.loginbtn.click();

          await this.page.waitForTimeout(2000);
    }

    async loginerrormessage():Promise<string>
    {
        return await this.errormessage.innerText();
    }
    
}