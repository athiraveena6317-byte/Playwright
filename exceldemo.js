//to install excel dependencies in package.json - npm install exceljs

//Function for read and write excel file
const ExcelJS = require('exceljs') //to import exceljs from package.json

async function writeExcelFile(filepath,searchValue,changeValue) {
    const workbook = new ExcelJS.Workbook(); //workbook object created to read the file
    await workbook.xlsx.readFile(filepath); //which workbook to read
    const worksheet = workbook.getWorksheet('Sheet1'); //which sheet to access and passed to read fn
    const output = await readExcelFile(worksheet,searchValue); //output object is returned from below function(returns Airi Satou cell number)
    const cell = worksheet.getCell(output.row,output.col+1); //output.row and output.col is stored in 'cell' keyword, output passed as parameter, col+n gives the next column numbers
    cell.value = changeValue; 
    await workbook.xlsx.writeFile(filepath); //to write the value
}
async function readExcelFile(worksheet,searchValue) {
    let output = {row:-1,col:-1} //assigning empty values initially, output object is declared
    worksheet.eachRow((row,rownumber) => {
        row.eachCell((cell,colnumber) => {
            //console.log(cell.value); //to print all cell values
            if(cell.value === searchValue) {
                output.row = rownumber; //passing the value from worksheet.eachRow
                output.col = colnumber;
            }
        })
    })
    return output;
}
//writeExcelFile("/home/athira/Documents/Playwright/downloads/Obsqura Testing.xlsx","Airi Satou","QA Lead")

module.exports = {readExcelFile,writeExcelFile};

//command to run function - node exceldemo.js