import{Page,Locator} from '@playwright/test';
import { BasePage } from './BasePage.js';


export class searchresultpage extends BasePage
{
    private readonly resultheader:Locator
    private readonly searchresult:Locator


    constructor(page:Page)
    {
        super(page)
        this.resultheader = page.locator("h1");
        this.searchresult = page.locator(`.product-thumb`);
    }

    async getsearchresultpageheader():Promise<string>
    {
       return  await this.resultheader.innerText()
    }

    async getsearchresult():Promise<number>
    {
       return await this.searchresult.count();
    }

    async selectandclickproduct(productname:string):Promise<void>
    {
        let productlocator:Locator =  this.page.getByRole('link',{name:productname,exact:true}).first();

        console.log(`click on the product : ${productname}`);

        await productlocator.click();
    }
}
