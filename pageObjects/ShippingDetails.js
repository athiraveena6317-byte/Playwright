class ShippingDetails {
    constructor(page) {
        this.page = page;
        this.firstName = page.locator("#first-name");
        this.lastName = page.locator("#last-name");
        this.postalCode = page.locator("#postal-code");
        this.continue = page.locator("#continue");
    }
    async userDetails(fname,lname,zip) {
        await this.firstName.fill(fname);
        await this.lastName.fill(lname);
        await this.postalCode.fill(zip);
    }

    async clickContinue() {
        await this.continue.click();
    }
}
module.exports = ShippingDetails;
