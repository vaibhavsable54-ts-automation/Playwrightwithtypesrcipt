import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage.js';

export class checkoutpage extends BasePage {
    private readonly Checkoutheader: Locator
    private readonly Firstname: Locator
    private readonly lastname: Locator
    private readonly comapny: Locator
    private readonly Address: Locator
    private readonly city: Locator
    private readonly pincode: Locator
    private readonly country: Locator
    private readonly state: Locator
    private readonly continuebutton: Locator
    private readonly addresssavemessage: Locator
    private readonly newaddress:Locator
    private readonly shippingmethod:Locator
    private readonly selectshippingmethod:Locator
    private readonly shippingsucess:Locator

    constructor(page: Page) {
        super(page)

        this.Checkoutheader = page.locator(`h1`)
        this.Firstname = page.locator(`//input[@name="firstname"]`);
        this.lastname = page.locator(`//input[@name="lastname"]`);
        this.comapny = page.locator(`//input[@name="company"]`);
        this.Address = page.locator(`//input[@name="address_1"]`);
        this.city = page.locator(`//input[@name="city"]`);
        this.pincode = page.locator(`//input[@name="postcode"]`);
        this.country = page.locator(`//select[@name="country_id"]`);
        this.state = page.locator(`//select[@name="zone_id"]`);
        this.continuebutton = page.locator(`//button[text()="Continue"]`);
        this.addresssavemessage = page.locator(`.alert.alert-success.alert-dismissible`);
        this.newaddress = page.locator(`#input-shipping-new`);
        this.shippingmethod = page.locator(`(//button[@class="btn btn-primary"])[2]`);
        this.selectshippingmethod = page.locator(`(//button[@class="btn btn-primary"])[5]`);
        this.shippingsucess = page.locator(`.alert.alert-success.alert-dismissible`);
        
        
    }

    async getcheckoutheader(): Promise<string> {
        return await this.Checkoutheader.innerText();
    }

    async clicknewaddress():Promise<void>
    {
        await this.newaddress.click();
    }

    async checkoutfirstname(firstname: string) {
        console.log(`First name of the customer : ${firstname}`);

        await this.Firstname.fill(firstname);
    }

    async checkoutsecondname(lastname: string) {

        console.log(`last name of the customer : ${lastname}`)

        await this.lastname.fill(lastname);
    }

    async checkoutcompsnyname(companyname: string) {
        console.log(`Name of the company : ${companyname}`);

        await this.comapny.fill(companyname);
    }

    async checkoutaddress(Address: string) {
        console.log(`Address of the customer : ${Address}`);

        await this.Address.fill(Address);

    }

    async checkoutcity(cityname: string) {
        console.log(`city of the customer : ${cityname}`);

        await this.city.fill(cityname);
    }

    async checkoutpincode(Enterpincode: string) {
        console.log(`Pincode of the customer : ${Enterpincode}`);

        await this.pincode.fill(Enterpincode);

    }

    async checkoutcountry(Entercountry: string) {
        console.log(`Counter of the customer : ${Entercountry}`);

        await this.country.selectOption({label:Entercountry});
    }

    async checkoutstate(Enterstate: string) {
        console.log(`Enter the state of the customer : ${Enterstate}`);

        await this.state.selectOption({label:Enterstate});
    }

    async clickcontinuebutton(): Promise<void> {
        
        await this.continuebutton.click();

    }

    async checkoutaddresssaved(): Promise<string> {

        return await this.addresssavemessage.innerText();
    }

    async chooseshippingmethod():Promise<void>
    {

        await this.shippingmethod.click();
        await this.selectshippingmethod.click();

    }

    async getshippingsucessmessage():Promise<string>
    {
        return await this.shippingsucess.innerText();
    }






}