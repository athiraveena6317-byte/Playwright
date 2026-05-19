//automate download excel and call writeExcel fn from exceldemo.js
//upload excel in tiiny host site
//https://playwright.dev/docs/intro - playwright functions

/*const { test,expect } = require("playwright/test");
const excel = require("../exceldemo.js");

test('Excel Assignment',async({page}) => {
    await page.goto("https://selenium.qabible.in/index.php");
    await page.getByRole("link", {name:'Table'}).click();
    await page.getByRole("link",{name:'Table Data Download'}).click();
    await page.waitForLoadState('networkidle');

    const [ download ] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole("button",{name:'Excel'}).click()
  ]);
    const fileName = download.suggestedFilename(); //to get the suggested filename from server
    await download.saveAs(`./downloads/${fileName}`); //mention path to save the file
    console.log('Downloaded file:', fileName);
    await excel.writeExcelFile(`./downloads/${fileName}`,"Airi Satou","QA Lead");

    await page.goto("https://tiiny.host/");
    const [fileChooser] = await Promise.all([
      page.waitForEvent('filechooser'),
      page.getByRole('button', { name: 'Upload file', exact: true }).click(),
    ]);
    await fileChooser.setFiles(`./downloads/${fileName}`);
    await expect(page.getByText('Obsqura Testing.xlsx')).toBeVisible();
    await page.getByPlaceholder("Email").fill("athiratest12345@gmail.com");
    await page.getByRole('button',{name: 'Continue'}).click();
    await expect(page.getByText("Success")).toBeVisible();
    //await page.pause();
})*/
