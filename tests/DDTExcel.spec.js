import {expect, test} from "@playwright/test"
import excel from "exceljs"
import path from "path"
// test("read data from excel ",async()=>{
//  let book=new excel.Workbook()
//  await book.xlsx.readFile(path.join(__dirname,"../testdata/data.xlsx"))
//  let sheet=book.getWorksheet("singledata")
// let url=sheet.getRow(2).getCell(1).toString()
// let username=sheet.getRow(2).getCell(2).toString()
// let password=sheet.getRow(2).getCell(3).toString()
// console.log(url)
// console.log(username)
// console.log(password)
// })
// test("read data from excel and login to sauce lab ",async({page})=>{
//  let book=new excel.Workbook()
//  await book.xlsx.readFile(path.join(__dirname,"../testdata/data.xlsx"))
//  let sheet=book.getWorksheet("singledata")
// let url=sheet.getRow(2).getCell(1).toString()
// let username=sheet.getRow(2).getCell(2).toString()
// let password=sheet.getRow(2).getCell(3).toString()
// await page.goto(url)
// await page.locator("#user-name").fill(username)
// await page.locator("#password").fill(password)
// await page.locator("#login-button").click()
// })

// test.describe("mutiple data",()=>{
//     const totalrow=4
// for(let row=2;row<=totalrow;row++){
//  test(`read multiple data from excel ${row} `,async()=>{
//  let book=new excel.Workbook()
//  await book.xlsx.readFile(path.join(__dirname,"../testdata/data.xlsx"))
//  let sheet=book.getWorksheet("mutipledata")
// for(let column=1;column<=sheet.actualColumnCount;column++)
// {
//   let data= sheet.getRow(row).getCell(column).toString()
//   console.log(data)
// }
// })
// }
// })

test.describe("mutiple data login with sauce lab",()=>{
    const totalrow=4
for(let row=2;row<=totalrow;row++){
 test(`read multiple data from excel ${row} `,async({page})=>{
 let book=new excel.Workbook()
 await book.xlsx.readFile(path.join(__dirname,"../testdata/data.xlsx"))
 let sheet=book.getWorksheet("mutipledata")
let url=sheet.getRow(row).getCell(1).toString()
let username=sheet.getRow(row).getCell(2).toString()
let password=sheet.getRow(row).getCell(3).toString()
await page.goto(url)
await page.locator("#user-name").fill(username)
await page.locator("#password").fill(password)
await page.locator("#login-button").click()
})
}
})


 test("writing data back to excel",async({page})=>{
 let book=new excel.Workbook()
 await book.xlsx.readFile(path.join(__dirname,"../testdata/data.xlsx"))
 let sheet=book.getWorksheet("sheet1")
 if(!sheet){
   sheet= book.addWorksheet("sheet1")
 }
 sheet.getRow(1).getCell(1).value="playwright"
  await book.xlsx.writeFile(path.join(__dirname,"../testdata/data.xlsx"))
})


 test.only("writing data back to excel from application",async({page})=>{
 let book=new excel.Workbook()
 await book.xlsx.readFile(path.join(__dirname,"../testdata/data.xlsx"))
 let sheet=book.getWorksheet("sheet2")
 if(!sheet){
   sheet= book.addWorksheet("sheet2")
 }
  await page.goto("https://www.amazon.in/")
  await page.locator("input#twotabsearchtextbox").fill("books")
  await page.locator("//div[@role='row']").first().waitFor()
 let data=await page.locator("//div[@role='row']").allTextContents()
 for(let i=0;i<=data.length;i++){
     sheet.getRow(i+1).getCell(1).value=data[i]
 }
  await book.xlsx.writeFile(path.join(__dirname,"../testdata/data.xlsx"))
})


