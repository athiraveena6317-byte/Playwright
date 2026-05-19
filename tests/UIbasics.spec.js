const {test,expect} = require("@playwright/test");
test.describe.configure({mode:"parallel"}); //to run the tests parallelly in a single file, by default it will run sequentially

//Old method of writing testcase
test('First playwright test',async function () {
})

//Newer method
test('Browser context playwright test',async({browser})=>{ //browser context
    const context=await browser.newContext(); //function - await is used for proper excecution
    const page=await context.newPage();       //for all functions await should be used
    await page.goto("https://google.com");    //page object creation
    console.log(await page.title());
    await page.goto("https://www.saucedemo.com");
    await page.locator("#user-name").fill("standarduser"); //wrong username given, 2 types of css selector-class and id. For id # is the tag, for class . is the tag
    await page.locator("#password").fill("secret_sauce");
    await page.locator("#login-button").click();
    //await page.pause();
    console.log(await page.locator("h3[data-test='error']").textContent());
    await expect(page.locator("h3[data-test='error']")).toContainText("Epic sadface"); //toContainText for partial check,toHaveText for full text check
    await expect(page.locator("h3[data-test='error']")).toHaveText("Epic sadface: Username and password do not match any user in this service");

    const username=page.locator("#user-name"); //another method
    const login=page.locator("#login-button");
    await username.fill("");  //to clear the existing value
    await username.fill("standard_user"); //correct value
    await login.click();
    const cardTitle=page.locator(".inventory_item_name ");
    console.log(await cardTitle.first().textContent()); //for first and last component we have function
    console.log(await cardTitle.nth(1).textContent()); //to print first component
    console.log(await cardTitle.allTextContents()); //to print all components
    //await page.pause();  //to continue the automation step over button can be clicked from inspect
})

test('Page playwright test',async({page})=>{ //page context
    await page.goto("https://google.com");
    console.log(await page.title());
    await expect(page).toHaveTitle("Google"); //assertions - condition check
})

test('UI controls',async({page})=>{
    await page.goto("https://selenium.qabible.in/index.php");
    await page.locator("//a[normalize-space()='Input Form']").click();
    //checkbox demo
    await page.locator("//a[normalize-space()='Checkbox Demo']").click();
    await page.locator("#gridCheck").check(); //.check or .click - both will work
    await expect(page.locator("#gridCheck")).toBeChecked(); //assertion
    expect (await page.locator("#gridCheck").isChecked()).toBeTruthy();//Another method of writing assertion
    await page.locator("a[href='radio-button-demo.php']").click();
    await page.locator("#inlineRadio1").check(); //checkbox
    await expect(page.locator("#inlineRadio1")).toBeChecked();
    //select dropdown
    await page.locator("a[href='select-input.php']").click();
    await page.locator("#single-input-field").selectOption("Red"); //dropdown select
    await expect(page.locator("#message-one")).toHaveText("Selected Color : Red");
    //Form submit
    await page.locator("a[href='form-submit.php']").click();
    await page.locator("#validationCustom01").fill("Athira"); //input field
    await page.locator("#validationCustom02").fill("Suja"); 
    await page.locator("#validationCustomUsername").fill("athirasuja");
    await page.locator("#validationCustom03").fill("Trivandrum");
    await page.locator("#validationCustom04").fill("Kerala");
    await page.locator("#validationCustom05").fill("123456");
    await page.locator("#invalidCheck").check();
    await page.locator("text='Submit form'").click();
    await expect (page.locator("#message-one")).toHaveText("Form has been submitted successfully!");
    //await page.pause();
})

//Child window and new tab handling

test('Child window and new tab handling', async ({browser})=> {
    const context = await browser.newContext();
    const page = await context.newPage();   // Parent window
    await page.goto('https://www.saucedemo.com');
    
// Open a child window - method 1
    const [childPage] = await Promise.all([
    context.waitForEvent('page'),
    page.evaluate(() => window.open('https://www.github.com'))
]);
  // Open a new tab from the child window - method 2(mostly used)
  const newTab = await context.newPage();
  await newTab.goto('https://google.com');
  console.log('Child window and new tab opened successfully.');
  //await page.pause();
  //await browser.close();
});

//npx playwright codegen https://www.saucedemo.com
//code is automatically generated when running the saucedemo site manually

//import { test, expect } from '@playwright/test';

  test('test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.locator('[data-test="checkout"]').click();
  await page.locator('[data-test="firstName"]').click();
  await page.locator('[data-test="firstName"]').fill('Athira');
  await page.locator('[data-test="lastName"]').click();
  await page.locator('[data-test="lastName"]').fill('Suja');
  await page.locator('[data-test="postalCode"]').click();
  await page.locator('[data-test="postalCode"]').fill('123456');
  await page.locator('[data-test="continue"]').click();
  await page.locator('[data-test="finish"]').click();
});

test('Special locators',async({page})=> {
    await page.goto("https://selenium.qabible.in/index.php");
    //await page.locator("//a[normalize-space()='Input Form']").click();
    await page.getByRole("link",{name:'Input Form'}).click();
    //await page.locator("//a[normalize-space()='Checkbox Demo'").click();
    await page.getByRole("link",{name:'Checkbox Demo'}).click();
    await page.getByLabel("Click on this check box").check();
    //await page.locator("//a[normalize-space()='Radio Buttons Demo']").click();
    await page.getByRole("link",{name:'Radio Buttons Demo'}).click();
    await page.getByLabel("45 to 60").check();
    //await page.locator("//a[normalize-space()='Select Input']").click();
    await page.getByRole("link",{name:'Select Input'}).click();
    await page.getByLabel("Select Color").selectOption("Yellow");
    //await page.locator("//a[normalize-space()='Form Submit']").click();
    await page.getByRole("link",{name: 'Form Submit', exact: true }).click();
    await page.getByPlaceholder("First name").fill("Athira");
    await page.getByPlaceholder("Last name").fill("Suja");
    await page.getByPlaceholder("Username").fill("athirasuja");
    await page.getByPlaceholder("City").fill("Trivandrum");
    await page.getByPlaceholder("State").fill("Kerala");
    await page.getByPlaceholder("Zip").fill("123456");
    await page.getByLabel("Agree to terms and conditions").check();
    await page.getByRole("button",{name:'Submit form'}).click();
    await page.getByRole("link",{name:'Simple Form Demo'}).click();
    await page.getByPlaceholder("Message").fill("Hello World");
    await page.getByRole("button",{name:'Show Message'}).click();
    await page.getByText("Your Message : Hello World").isVisible();
    await page.getByRole("link",{name:'Home'}).click();
    //await page.pause();
})

//Command for seeing the steps in UI - npx playwright test --ui
//In case of any error while running in ui - copy command button(AI fix button) is there. copy and paste in chatgpt to find the exact error.
//To run the test in debug mode - npx playwright test 'file name' --debug
// npx playwright codegen http://saucedemo.com - to generate code automatically. By manually excecuting the steps, playwright code is generated.