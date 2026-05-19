const { test,expect } = require("playwright/test");
/*const Login = require("../pageObjects/Login");
const Dashboard = require("../pageObjects/Dashboard");
const Cart = require("../pageObjects/Cart");
const ShippingDetails = require("../pageObjects/ShippingDetails");
const Summary = require("../pageObjects/Summary");*/
const PoManager = require("../pageObjects/PoManager");
const { customtest } = require("../utils/test-base");
const testData = JSON.parse(JSON.stringify(require('../utils/placeOrderTestData.json')));//for a single data

for(const data of testData) { //gets array of data from test data.Previously it was a string with one data
test(`Shopping cart application using page object model for ${data.productName}`,async({page})=> {
   // const username = "standard_user";
   // const password = "secret_sauce";
   // const productName = "Sauce Labs Backpack";
    const pomanager = new PoManager(page);
    // const login = new Login(page);
    const login = pomanager.getLoginPage();
    await login.goto();
    await login.validLogin(data.username,data.password);
    //const dashboard = new Dashboard(page);
    const dashboard = pomanager.getDashboard();
    await dashboard.selectProduct(data.productName);
    await dashboard.moveToCart();
    //const cart = new Cart(page);
    const cart = pomanager.getCart();
    await cart.checkout();
    //const shipping = new ShippingDetails(page);
    const shipping = pomanager.getShipping();
    await shipping.userDetails("Athira","Suja","0123456");
    await shipping.clickContinue();
    //const summary = new Summary(page);
    const summary = pomanager.getSummary();
    await summary.summaryDetails();
    await summary.clickFinish();
    await expect(page.locator(".complete-header")).toHaveText("Thank you for your order!");
})
}

customtest('Customised Testcase',async({page,testDataForOrder})=> {
    const pomanager = new PoManager(page);
    const login = pomanager.getLoginPage();
    await login.goto();
    await login.validLogin(testDataForOrder.username,testDataForOrder.password);
    const dashboard = pomanager.getDashboard();
    await dashboard.selectProduct(testDataForOrder.productName);
    await dashboard.moveToCart();
    const cart = pomanager.getCart();
    await cart.checkout();
})