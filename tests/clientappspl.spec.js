const { test,expect } = require("@playwright/test")
test('@web Client app login using special locators',async({page})=> {
    await page.goto("https://www.saucedemo.com");
    await page.getByPlaceholder("Username").fill("standard_user");
    await page.getByPlaceholder("Password").fill("secret_sauce");
    await page.getByRole("button",{name:'Login'}).click();
    await page.waitForLoadState('networkidle');
    await page.getByText("Sauce Labs Backpack").first().waitFor();
    console.log(await page.locator(".inventory_item_name ").allTextContents());
    const product = page.locator(".inventory_item");
    const productName = "Sauce Labs Backpack";
    const count = await page.locator(".inventory_item_name ").count();
    console.log(count);
    for(let i=0;i<count;i++) {
        if(await page.locator(".inventory_item_name ").nth(i).textContent()===productName) {
            await product.nth(i).locator("text='Add to cart'").click();
            break;
        }
    }
    await page.locator(".shopping_cart_link").click();
    await page.getByText("Sauce Labs Backpack").waitFor();
    await page.getByRole("button",{name:'Checkout'}).click();
    await page.getByPlaceholder("First Name").fill("Athira");
    await page.getByPlaceholder("Last Name").fill("Suja");
    await page.getByPlaceholder("Zip/Postal Code").fill("123456");
    await page.getByRole("button",{name: 'Continue'}).click();
    await page.getByText("Payment Information:").waitFor();
    await expect(page.getByText("Item total: $29.99")).toHaveText("Item total: $29.99");
    await page.getByRole("button",{name:'Finish'}).click();
    await expect (page.getByText("Thank you for your order!")).toHaveText("Thank you for your order!");
    //await page.pause();
})
