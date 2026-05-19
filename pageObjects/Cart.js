class Cart {
    constructor(page) {
        this.page = page;
        this.product = page.locator(".inventory_item_name");
        this.checkoutBtn = page.locator("#checkout")

    }
    async checkout() {
        await this.product.waitFor();
        await this.checkoutBtn.click();
    }
}
module.exports = Cart;
