import {test,expect} from '@playwright/test';


let AUTH_TOKEN = {'Authorization':'Bearer gorest_zJSo0269GKBpjUH5V6zJuOv4TelSkwAH9H9QpKLosEd3ic5ex'}

test("Fetch all user data of all gorest users", async ({request})=>{

   let Response =  await request.get("https://gorest.co.in/public/v3/users",{headers:AUTH_TOKEN});

   let jsonresponse = await Response.json(); //converting the response in json format

   console.log(jsonresponse);

   console.log(`Status code is : `+Response.status());

   console.log(`Status message is : `+Response.statusText());
});

test("Fetch all user data of single gorest users", async ({request})=>{

   let Response =  await request.get("https://gorest.co.in/public/v3/users/019b8c6b-4940-770f-801c-b26a9e608776",{headers:AUTH_TOKEN});

   let jsonresponse = await Response.json(); //converting the response in json format

   console.log(jsonresponse);

   console.log(`Status code is : `+Response.status());

   console.log(`Status message is : `+Response.statusText());
});

test("Create a new user on gorest",async({request})=>{


    let userdata = {
      
      email: `zexample${Date.now()}@example.com`,
      name: 'Aarnave Sharma',
      status: 'active'
      
    }

    let response = await request.post("https://gorest.co.in/public/v3/users"
                      ,{headers:AUTH_TOKEN,data:userdata});


    let jsonresponse = await response.json(); //converting the response in json format

   console.log(jsonresponse);                  
    

    console.log(`Status of the response :`+response.status());

    console.log(`Status message is : `+response.statusText());

})

test("Update all the data using put",async({request})=>{

   let userdata = {
      
      email: `zexample${Date.now()}@example.com`,
      name: 'Pravin Sharma',
      status: 'inactive'
      
    }

   let response = await request.patch("https://gorest.co.in/public/v3/users/01a226e3-8634-7073-9d76-16201d294e09"
                      ,{headers:AUTH_TOKEN,data:userdata});

                      let jsonresponse = await response.json(); //converting the response in json format

   console.log(jsonresponse);                  
    

    console.log(`Status of the response :`+response.status());

    console.log(`Status message is : `+response.statusText());
});

test("Deleting the gorest users", async ({request})=>{

   let Response =  await request.delete("https://gorest.co.in/public/v3/users/01a226e3-8634-7073-9d76-16201d294e09",{headers:AUTH_TOKEN});

   let jsonresponse = Response.json(); //converting the response in json format

   console.log(jsonresponse);

   console.log(`Status code is : `+Response.status());

   console.log(`Status message is : `+Response.statusText());
});