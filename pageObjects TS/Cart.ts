import { Locator, Page } from "@playwright/test";

export class Cart { //export added
    //in TS intance variables need declaration
    page: Page
    product: Locator
    checkoutBtn: Locator

    constructor(page: Page) { //data type declared for parameters
        this.page = page;
        this.product = page.locator(".inventory_item_name");
        this.checkoutBtn = page.locator("#checkout")

    }
    async checkout() {
        await this.product.waitFor();
        await this.checkoutBtn.click();
    }
}
//module.exports = Cart; //In tS this is not required
