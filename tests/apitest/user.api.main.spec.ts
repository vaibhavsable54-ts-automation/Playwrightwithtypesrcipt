import { expect,test } from '../../src/fixtures/apifuxtures.js'

const TOKEN = process.env.API_TOKEN?.trim()

if (!TOKEN) {
    throw new Error('API_TOKEN is not configured in config/.env.qa');
}

const AUTH_TOKEN = {
    Authorization: TOKEN.startsWith('Bearer ') ? TOKEN : `Bearer ${TOKEN}`
}

let userid: string

test.describe.serial("End to end testing of gorest api",()=>{



test("get All user api test  - gorestapi", async ({apihelper})=>{

    let response = await apihelper.getrequest("/public/v3/users");

    console.log(response.responsebody);

    expect.soft(response.statuscode).toBe(200);

    expect.soft(response.responsebody.data.length).toBeGreaterThan(0);

})

test("Create new user in gorest api", async ({apihelper})=>
{
    let userdata = {
        email: `aarav.${Date.now()}@example.com`,
        name: 'Aarava Sharmaa',
        status: 'active'
    }

    let request = await apihelper.postrequest("/public/v3/users",userdata,AUTH_TOKEN);

    console.log(request.responsebody);

    expect.soft(request.statuscode).toBe(201);

    expect.soft(request.responsebody.name).toBe("Aarava Sharmaa");

    userid = request.responsebody.id;

    console.log(`The user id of the user is  : `+userid);
    

})


test("Update the user in gorest api", async ({apihelper})=>{

    let userdata = {
        
        name: 'Aaravaa Sharmaaa',
        email: `aarav.${Date.now()}@example.com`,
        status: 'active'
    }

    let request = await apihelper.updaterequest(`/public/v3/users/${userid}`,userdata,AUTH_TOKEN)

    console.log(request.responsebody);

    expect(request.statuscode).toBe(200);

    expect(request.responsebody.name).toBe("Aaravaa Sharmaaa");

})

test("Delete the userid of gorest", async ({apihelper})=>
{

        let request = await apihelper.deleterequest(`/public/v3/users/${userid}`,AUTH_TOKEN)

        expect(request.statuscode).toBe(204);

        expect(request.responsebody).toBe("No Content");


})

test("Fetch deleted api of gorest", async ({apihelper})=>{

            let request = await apihelper.deleterequest(`/public/v3/users/${userid}`,AUTH_TOKEN)

            expect(request.statuscode).toBe(404);
            console.log(request.responsebody);

})

})