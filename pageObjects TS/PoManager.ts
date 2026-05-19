import { Page } from "@playwright/test";
import { Login } from "./Login";
import { Dashboard } from "./Dashboard";
import { Cart } from "./Cart";
import { ShippingDetails } from "./ShippingDetails";
import { Summary } from "./Summary";

//Object creation is time consuming.To reduce network conjesion PO manager is created and function is called in test from here
/*const Cart = require("./Cart");
const Dashboard = require("./Dashboard");
const Login = require("./Login");
const ShippingDetails = require("./ShippingDetails");
const Summary = require("./Summary");*/

export class PoManager { //In TS import format is used. const is for common JS format
    page: Page
    login: Login
    dashboard: Dashboard
    cart: Cart
    shipping: ShippingDetails
    summary: Summary
    constructor(page: Page) {
        this.page = page;
        this.login = new Login(page);
        this.dashboard = new Dashboard(page);
        this.cart = new Cart(page);
        this.shipping = new ShippingDetails(page);
        this.summary = new Summary(page);
    }
    getLoginPage() {
        return this.login;
    }

    getDashboard() {
        return this.dashboard;
    }

    getCart() {
        return this.cart;
    }

    getShipping() {
        return this.shipping;
    }

    getSummary() {
        return this.summary;
    }
}
//module.exports = PoManager;