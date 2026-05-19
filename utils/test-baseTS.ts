//how to pass test data from a js file(from object),customtest is the extension of basetest(basetest - inbuilt keyword in playwright for custom tests)

import _baseTest from "playwright/test";
interface TestDataForOrder {
    username: string,
    password: string,
    productName: string
}

export const customtest = _baseTest.extend<{testDataForOrder:TestDataForOrder}>( //creating object 
    {
        testDataForOrder: { //passes a fixture/object to customtest
            username: "standard_user",
            password:"secret_sauce",
            productName:"Sauce Labs Bike Light"
        }
    }
)