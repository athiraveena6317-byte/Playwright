const { test,expect } = require("playwright/test");

test('@api API demo - POST request - Create user',async({request}) => {
    const response=await request.post("https://jsonplaceholder.typicode.com/users", { //saving the post request data in response keyword
        data:{
            name:'John do',
            email:'john@gmail.com'
        }
    });
    expect(response.status()).toBe(201); //assertion
    const responseBody=await response.json();
    expect(responseBody.name).toBe('John do');
    expect(responseBody.email).toBe('john@gmail.com');
    console.log(responseBody.name);
    console.log(responseBody.email);
})

test('@api API demo - GET request - Retrieve user details',async({request}) => {
    const response = await request.get("https://jsonplaceholder.typicode.com/users");
    expect (response.ok()).toBeTruthy();
    const body=await response.json();
    expect (body.length).toBeGreaterThan(0);
    console.log(body); //to print whole json
    console.log(body[0].address.geo); //to print the address object
})
