import{Page,Locator} from '@playwright/test';
import { BasePage } from './BasePage.js';

export class HomePage extends BasePage
{
   
    private readonly logoutbtn:Locator;
    private readonly searchbar:Locator;
    private readonly hearder:Locator;
    private readonly searchicon:Locator

    constructor(page:Page)
    {
        super(page)
        
        this.logoutbtn = page.locator(`(//a[text()="Logout"])[2]`);
        this.searchbar = page.locator(`//input[@name="search"]`);
        this.hearder = page.locator("//h2");
        this.searchicon = page.locator(`.btn.btn-light.btn-lg`);
        
    }

    //public action method

    async titleofhomepage():Promise<string>
    {
        return await this.page.title()
    }

    async headersofhomepage():Promise<string[]>
    {
        let headerslist = await this.hearder.allInnerTexts();

        return headerslist;
    }

    async homepagelogoutlink():Promise<boolean>
    {
        return await this.logoutbtn.isVisible()
    }

    async homepagesearchicon():Promise<boolean>
    {
        return await this.searchicon.isVisible();
    }

    async dosearch(searchtext:string)
    {
        console.log(`Searching for the product : ${searchtext}`);

        await this.searchbar.fill(searchtext);

        await this.searchicon.click();
    }
}