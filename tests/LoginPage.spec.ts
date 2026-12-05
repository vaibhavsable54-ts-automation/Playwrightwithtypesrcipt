import { expect,test } from '../src/fixtures/Pagefixture.js'
import {CsvHelper} from '../src/utils/csvutils.js'
import {ExcelHelper} from '../src/utils/excelutils.js'
import {JsonHelper} from '../src/utils/jsonutils.js'

test.beforeEach(async ({loginpage})=>
{

    await loginpage.gotologinpage();

})

test("Login Page Test", async({loginpage})=>{

    
   let title =  await loginpage.getloginpagetitle();

   expect(title).toBe("Account Login");

})

test("forget password reset link exist", async ({loginpage})=>
{
    
   let forgetpwdlink =  await loginpage.isforgetpasswordavailable();

   expect(forgetpwdlink).toBeTruthy();
})

test("Doing the actual login", async ({loginpage,homepage})=>
{
    
    await loginpage.dologin(process.env.USER_NAME!,process.env.PASSWORD!);

    let flag:boolean = await homepage.homepagelogoutlink();

    expect(flag).toBeTruthy();
})

//negative testing

let testData = CsvHelper.readCsv("src/testdata/logindata.csv")

for (let creds of testData)
{
    test(`Negative login with username : ${creds.username} and password : ${creds.password}`,async ({loginpage})=>{
        
        await loginpage.dologin(creds.username,creds.password);

        let errormessage = await loginpage.loginerrormessage();

        expect(errormessage).toBe(" Warning: No match for E-Mail Address and/or Password.")
        })
}

//negative testing with excel sheet data

let testData2 = ExcelHelper.readExcel("src/testdata/logindata.xlsx")

for (let creds of testData2)
{
    test(`Negative login with excel file username : ${creds.username} and password : ${creds.password}`,async ({loginpage})=>{
        
        await loginpage.dologin(creds.username,creds.password);

        let errormessage = await loginpage.loginerrormessage();

        expect(errormessage).toBe(" Warning: No match for E-Mail Address and/or Password.")
        })
}

//negative testing with json file data

let testData3 = JsonHelper.readJson("src/testdata/jsondata.json")

for (let creds of testData3)
{
    test(`Negative login with json file username : ${creds.username} and password : ${creds.password}`,async ({loginpage})=>{
        
        await loginpage.dologin(creds.username,creds.password);

        let errormessage = await loginpage.loginerrormessage();

        expect(errormessage).toBe(" Warning: No match for E-Mail Address and/or Password.")
        })
}