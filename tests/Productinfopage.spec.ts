import { expect,test } from '../src/fixtures/Pagefixture.js'




test.beforeEach(async ({loginpage})=>
{
    await loginpage.gotologinpage();

    await loginpage.dologin(process.env.USER_NAME!,process.env.PASSWORD!);    
})

test("verify product image count", async ({homepage,Searchresultpage,productinfopage})=>{

    await homepage.dosearch("Macbook");

    await Searchresultpage.selectandclickproduct("MacBook Air");

    let imagecount = await productinfopage.getproductimagescount();

    expect(imagecount).toBeGreaterThan(1);

})

test("verify complete information of the product", async ({homepage,Searchresultpage,productinfopage})=>{

    await homepage.dosearch("Macbook");

    await Searchresultpage.selectandclickproduct("MacBook Air");

    let productinfo = await productinfopage.getproductcompleteinfo();

    console.log(productinfo);

    expect.soft(productinfo.get("Brand")).toBe("Apple");
    expect.soft(productinfo.get("Product Code")).toBe("Product 17");
    expect.soft(productinfo.get("Reward Points")).toBe("700");
    expect.soft(productinfo.get("Availability")).toBe("In Stock");
    expect.soft(productinfo.get("product price")).toBe("$1,202.00");

})

test("Add the product into the cart", async({homepage,Searchresultpage,productinfopage})=>
{

    await homepage.dosearch("Macbook");

    await Searchresultpage.selectandclickproduct("MacBook Air");

    await productinfopage.addproductquantitycount("1");

    let sucessmessage = await productinfopage.checkproductaddtocartmessage();

    expect(sucessmessage).toEqual(" Success: You have added MacBook Air to your shopping cart!");

})

test("Redirect to checkout page", async({homepage,Searchresultpage,productinfopage,Checkoutpage})=>
{
    await homepage.dosearch("Macbook");

    await Searchresultpage.selectandclickproduct("MacBook Air");

    await productinfopage.addproductquantitycount("1");

    await productinfopage.redirectusertocheckout();

    await productinfopage.clickcheckout();

    let headertext = await Checkoutpage.getcheckoutheader();

    expect(headertext).toBe("Checkout");

})

test("Remove the product from cart", async({homepage,Searchresultpage,productinfopage})=>
{
    await homepage.dosearch("Macbook");

    await Searchresultpage.selectandclickproduct("MacBook Air");

    await productinfopage.addproductquantitycount("1");

    await productinfopage.closesucesspopup();

    await productinfopage.redirectusertocheckout();

    await productinfopage.removetheproduct();

   let removesucessmessage = await productinfopage.getremovesucessmessage();

   expect(removesucessmessage).toEqual(" Success: You have removed an item from your shopping cart!");
})