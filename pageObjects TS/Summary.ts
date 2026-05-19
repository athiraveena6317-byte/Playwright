import { Locator, Page } from "@playwright/test";

export class Summary {
    page: Page
    summary: Locator;
    sumTotal: Locator;
    finish: Locator;

    constructor(page: Page) {
        this.page = page;
        this.summary = page.locator(".summary_info");
        this.sumTotal = page.locator(".summary_subtotal_label");
        this.finish = page.locator("#finish");
    }

    async summaryDetails() {
        await this.summary.waitFor();
        console.log(await this.sumTotal.textContent());
    }

    async clickFinish() {
        await this.finish.click();
    }
}
//module.exports = Summary;
