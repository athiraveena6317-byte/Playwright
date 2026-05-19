import { Locator, Page } from "@playwright/test";

export class ShippingDetails {
    page: Page;
    firstName: Locator;
    lastName: Locator;
    postalCode: Locator;
    continue: Locator;

    constructor(page: Page) {
        this.page = page;
        this.firstName = page.locator("#first-name");
        this.lastName = page.locator("#last-name");
        this.postalCode = page.locator("#postal-code");
        this.continue = page.locator("#continue");
    }
    async userDetails(fname:string,lname:string,zip:string) {
        await this.firstName.fill(fname);
        await this.lastName.fill(lname);
        await this.postalCode.fill(zip);
    }

    async clickContinue() {
        await this.continue.click();
    }
}
//module.exports = ShippingDetails;
