const {test,expect} = require("@playwright/test");

test('Pop up validations',async({page}) => {
    await page.goto("https://www.saucedemo.com");
    await expect(page.locator(".error-message-container.error")).toBeHidden();
    await page.getByRole("button",{name: 'Login'}).click();
    await expect(page.locator(".error-message-container.error")).toBeVisible(); //pop-up validation
    //dialog
    await page.goto("https://selenium.qabible.in/index.php");
    await page.getByRole("link",{name:'Alerts and Modals'}).click();
    await page.getByRole("link",{name: 'Javascript Alert'}).click();
    page.on('dialog',async dialog => {
        console.log(dialog.message());
        await dialog.accept();
    })
    await page.locator(".btn.btn-warning").click(); //since multiple click me we can't use spl locators
    await page.getByRole("link", {name:'Others'}).hover();
    //i frame
    await page.goto("https://demoqa.com/frames");
    const framePage = page.frameLocator("#frame1");
    console.log(await framePage.locator("#sampleHeading").textContent());
    await expect(page.frameLocator("#frame1").locator("#sampleHeading")).toHaveText("This is a sample page");
    //await page.pause();
})

test('Screenshot',async({page}) => {
    await page.goto("https://www.saucedemo.com");
    await expect(page.locator(".error-message-container.error")).toBeHidden();
    await page.getByRole("button",{name: 'Login'}).click();
    await page.locator(".error-message-container.error").screenshot({path:'error.png'}) //saves as error.png(screenshot of error message)
    await expect(page.locator(".error-message-container.error")).toBeVisible();
    await page.screenshot({path:'error1.png'}); //screenshot of entire page
    //await page.pause();
})

/*test('Visual Comparison',async({page}) => { //comparison using screenshot
    await page.goto("https://www.saucedemo.com");
    expect(await page.screenshot()).toMatchSnapshot("saucedemo.png"); //on initial run error will be thrown and snapshot will be saved in the folder.After initial run page screenshot will compare with the saved snapshot
})*/