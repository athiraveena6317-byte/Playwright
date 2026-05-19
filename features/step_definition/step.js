const { expect } = require("@playwright/test");
const { chromium } = require("@playwright/test");
const PoManager = require("../../pageObjects/PoManager");
const { Given, When, Then } = require("@cucumber/cucumber");

Given('The username {string} and password {string} and click on the login button', async function (username, password) {
    this.pomanager = new PoManager(this.page);
    const login = this.pomanager.getLoginPage();
    await login.goto();
    await login.validLogin(username,password);
});

When('The dashboard is displayed and the product {string} is added to the cart', async function (productName) {
    const dashboard = this.pomanager.getDashboard();
    await dashboard.selectProduct(productName);
    await dashboard.moveToCart();
});

Then('The mycart is displayed and click on the checkout button', async function () {
    const cart = this.pomanager.getCart();
    await cart.checkout();
});

When('The shipping details are entered and the continue button is clicked', async function () {
    const shipping = this.pomanager.getShipping();
    await shipping.userDetails("Athira","Suja","0123456");
    await shipping.clickContinue();
});

Then('The summary of mycart is displayed', async function () {
    this.summary = this.pomanager.getSummary();
    await this.summary.summaryDetails();
});

When('The finish button is clicked', async function () {
    await this.summary.clickFinish();
});

Then('The order is placed and the message-Thank you for your order is displayed', async function () {
    await expect(this.page.locator(".complete-header")).toHaveText("Thank you for your order!");
});

//Scenario 2
Given('The username {string} and password {string} click on the login button', async function (uname, pass) {
    await this.page.goto("https://www.saucedemo.com");
    await this.page.locator("#user-name").fill(uname);
    await this.page.locator("#login-button").click();   
});

Then('Verify error message is displayed', async function () {
    console.log(await this.page.locator("h3[data-test='error']").textContent());
    await expect(this.page.locator("h3[data-test='error']")).toContainText("Epic sadface");
});
