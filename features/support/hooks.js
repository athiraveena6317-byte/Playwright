const { Before, AfterStep, Status, After } = require("@cucumber/cucumber");
const { chromium } = require("playwright/test");

//Before scenario this hook will be excecuted
Before(async function() {
    console.log("Iam first");
    const browser = await chromium.launch({headless:false});
    const context = await browser.newContext();
    this.page = await context.newPage(); //page is a global variable(to call globally)
})

//After each step (given,when,then) this hook will be excecuted
AfterStep(async function({result}) {
    if(result.status === Status.FAILED) {
        const buffer = await this.page.screenshot;
        await this.page.screenshot({path:'screenshot1.png'});
        this.attach(buffer.toString('base64'),'base64:image/png'); //to replace the existing error screenshot in buffer
        console.log("Screenshot logged");
    }
})

//After each scenario this will run
After(async function() {
    console.log("Iam last");

})