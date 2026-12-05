import { HomePage } from 'src/pages/HomePage.js';
import { expect,test } from '../src/fixtures/Pagefixture.js'
import { searchresultpage } from 'src/pages/searchresultpage.js';


test.beforeEach(async ({loginpage})=>
{
    await loginpage.gotologinpage();

    await loginpage.dologin(process.env.USER_NAME!,process.env.PASSWORD!);    
})

test("verify search functionality header test", async ({homepage,Searchresultpage})=>
{
    await homepage.dosearch("macbook");

    let searchheader = await Searchresultpage.getsearchresultpageheader();

    expect(searchheader).toContain(`Search - macbook`);
})

test("Verify search functionality result count", async({homepage,Searchresultpage})=>
{
    await homepage.dosearch("Macbook");

    let searchcount = await Searchresultpage.getsearchresult();

    expect(searchcount).toBeGreaterThan(0);

})

test("verify click if landing on the product detail page", async ({homepage,Searchresultpage,page})=>{

    await homepage.dosearch("Macbook");

    await Searchresultpage.selectandclickproduct("MacBook Air");

    expect(page).toHaveTitle("MacBook Air");



    
})