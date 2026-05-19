//how to pass test data from a js file(from object),customtest is the extension of basetest(basetest - inbuilt keyword in playwright for custom tests)

const _baseTest = require("playwright/test");

exports.customtest = _baseTest.test.extend( 
    {
        testDataForOrder: { //passes a fixture/object to customtest
            username: "standard_user",
            password:"secret_sauce",
            productName:"Sauce Labs Bike Light"
        }
    }
)