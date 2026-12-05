import { checkoutpage } from 'src/pages/checkoutpage.js';
import { expect,test } from '../src/fixtures/Pagefixture.js'

test.beforeEach(async ({loginpage})=>
{
    await loginpage.gotologinpage();

    await loginpage.dologin(process.env.USER_NAME!,process.env.PASSWORD!);    
});

test("Fill the address for checkout", async ({homepage,Searchresultpage,productinfopage,Checkoutpage})=>
{
    await homepage.dosearch("Macbook");

    await Searchresultpage.selectandclickproduct("MacBook Air");

    

    await productinfopage.addproductquantitycount("1");

    await productinfopage.redirectusertocheckout();

    await productinfopage.clickcheckout();

    await Checkoutpage.clicknewaddress();

    await Checkoutpage.checkoutfirstname("Vaibhav");

    await Checkoutpage.checkoutsecondname("Sable");

    await Checkoutpage.checkoutcompsnyname("Zenith");

    await Checkoutpage.checkoutaddress("Noida sector 59");

    await Checkoutpage.checkoutcity("Noida");

    await Checkoutpage.checkoutpincode("201301");

    await Checkoutpage.checkoutcountry("India");

    await Checkoutpage.checkoutstate("Maharashtra");

    await Checkoutpage.clickcontinuebutton();

    let sucessmessage = await Checkoutpage.checkoutaddresssaved();

    expect(sucessmessage).toBe(" Success: You have changed shipping address!")

});