import{Page,Locator} from '@playwright/test';
import { BasePage } from './BasePage.js';
import { registerHooks } from 'node:module';

export class Productinfopage extends BasePage
{
    private readonly productheader:Locator
    private readonly productmetadat:Locator
    private readonly productprice:Locator
    private readonly productimage:Locator
    private readonly map:Map<string,string>
    private readonly productquantity:Locator
    private readonly productaddtocartbutton:Locator
    private readonly productaddedtothecart:Locator
    private readonly Productcartbutton:Locator
    private readonly productclickcheckout:Locator
    private readonly removeproduct:Locator
    private readonly removesuccess:Locator
    private readonly sucesspopuo:Locator

    constructor(page:Page)
    {
        super(page)
        this.productheader = page.locator("h1");
        this.productmetadat= page.locator(`(//div[@class="col-sm"]//ul[@class="list-unstyled"])[1]`);
        this.productprice = page.locator(`.price-new`);
        this.productimage = page.locator(`//div[@class="image magnific-popup"]//img`);
        this.map = new Map<string,string>();
        this.productquantity = page.locator(`//input[@name="quantity"]`);
        this.productaddtocartbutton = page.locator(`//button[text()="Add to Cart"]`);
        this.productaddedtothecart = page.locator(`.alert.alert-success.alert-dismissible`);
        this.Productcartbutton = page.locator(`//button[@data-bs-toggle="dropdown"]`);
        this.productclickcheckout = page.locator(`.fa-solid.fa-share`).nth(0);
        this.removeproduct = page.locator(`.fa-solid.fa-circle-xmark`);
        this.removesuccess = page.locator(`.alert.alert-success.alert-dismissible`);
        this.sucesspopuo = page.locator(`.btn-close`).nth(0);
    }

    async getproductheader():Promise<string>
    {
        return await this.productheader.innerText()
    }

    async getproductimagescount():Promise<number>
    {
        await this.productimage.first().waitFor({state:'visible'});

        return await this.productimage.count();
    }

    async getmetadataofproduct()
    {
        await this.productmetadat.first().waitFor({state:'visible'});

        let metainfo = await this.productmetadat.locator("li").allInnerTexts();

        for(let data of metainfo)
        {
            let meta = data.split(":");
            let metakey = meta[0].trim();
            let metavalue = meta[1].trim();

            this.map.set(metakey,metavalue);
        }

    }

    async getproductprice()
    {
        let priceinfo = await this.productprice.innerText();
        this.map.set("product price",priceinfo);
    }

    async getproductcompleteinfo():Promise<Map<string, string>>
    {
        await this.getmetadataofproduct()
        await this.getproductprice();

        return this.map
    }

    async addproductquantitycount(productcount:string)
    {
        console.log(`Quantity of product adding to cart : ${productcount}`);

        await this.productquantity.fill(productcount);

        await this.productaddtocartbutton.click();
    }

    async checkproductaddtocartmessage():Promise<string>
    {
        return await this.productaddedtothecart.innerText();
    }

    async redirectusertocheckout():Promise<void>
    {
       return  await this.Productcartbutton.click();
       
    }

    async clickcheckout()
    {
        await this.productclickcheckout.click();
        await this.page.waitForTimeout(1000);

    
    }

    async removetheproduct()
    {
        await this.removeproduct.click();
    }

    async getremovesucessmessage():Promise<string>
    {
        return await this.removesuccess.innerText()
    }

    async closesucesspopup()
    {
        await this.sucesspopuo.click();
        await this.page.waitForTimeout(1000);
    }
    
    
}