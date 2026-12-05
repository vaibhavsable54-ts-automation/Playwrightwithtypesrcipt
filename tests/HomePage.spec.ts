import { expect,test } from '../src/fixtures/Pagefixture.js'



test.beforeEach(async ({loginpage})=>
{
    

    await loginpage.gotologinpage();

    await loginpage.dologin(process.env.USER_NAME!,process.env.PASSWORD!);

    
})

test("To check home page title", async ({homepage})=>
{
      let titlehomepage = await homepage.titleofhomepage();

      expect(titlehomepage).toBe("My Account");
} )

test("Headers of home page", async ({homepage})=>
{
    let headers = await homepage.headersofhomepage();

    expect(headers).toHaveLength(3);

    expect(headers).toEqual(["My Orders","My Affiliate Account","Newsletter"])
})

test("To check logout link",async ({homepage})=>
{
    let homepageLOlinnk = await homepage.homepagelogoutlink();

    expect(homepageLOlinnk).toBeTruthy();
})