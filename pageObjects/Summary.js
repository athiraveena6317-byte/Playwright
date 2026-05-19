class Summary {
    constructor(page) {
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
module.exports = Summary;
