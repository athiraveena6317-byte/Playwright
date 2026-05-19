//Applying network wait

const {test,expect} = require("@playwright/test")
test('@web Client app login',async({page})=> {
    await page.goto("https://www.saucedemo.com");
    await page.locator("#user-name").fill("standard_user");
    await page.locator("#password").fill("secret_sauce");
    await page.locator("#login-button").click();
    await page.waitForLoadState('networkidle'); //to make the network slow
    await page.locator(".inventory_item_name ").first().waitFor(); //wait for the element to show
    console.log(await page.locator(".inventory_item_name ").allTextContents())
    const product=page.locator(".inventory_item"); //to select first item
    const productName="Sauce Labs Backpack";
    const count=await page.locator(".inventory_item_name ").count();
    console.log(count);
    for(let i=0;i<count;i++) {
        if(await page.locator(".inventory_item_name ").nth(i).textContent()===productName) { //nth(i) to choose that particular product name
            await product.nth(i).locator("text=Add to cart").click(); //nth(i) to select that particular card
            break; //keyword to exit the loop
        }
    }
    await page.locator(".shopping_cart_link").click(); //Open cart
    await page.locator(".inventory_item_name").waitFor();
    await page.locator("#checkout").click();
    await page.locator("#first-name").fill("Athira");
    await page.locator("#last-name").fill("Suja");
    await page.locator("#postal-code").fill("123456");
    await page.locator("#continue").click();
    await page.locator(".summary_info").waitFor();
    console.log((await page.locator(".summary_subtotal_label").textContent()));
    await expect(page.locator(".summary_subtotal_label")).toHaveText("Item total: $29.99");
    await page.locator("#finish").click();
    await expect(page.locator(".complete-header")).toHaveText("Thank you for your order!");
    //await page.pause();
})
