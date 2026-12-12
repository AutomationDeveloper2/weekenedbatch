import {test} from "@playwright/test"
test("fixtures",async({browser})=>{
   //test.slow();
   console.log(test.info().timeout);
 let context1=await browser.newContext();
 let page1=await context1.newPage();
 await page1.goto("https://excalidraw.com/")
 await page1.goto("https://www.instagram.com/")


   //  let context2=await browser.newContext();
   //  let page2=await context2.newPage();
   // await page2.goto("https://www.instagram.com/")

})

// test("browser fixtures",async({browser})=>{
//    let context= await browser.newContext();
//    let page= await context.newPage();
//    await page.goto("https://www.instagram.com/")

// })
// test("browserName fixtures",async({browser,browserName})=>{
//     console.log(browserName)
//    let context= await browser.newContext();
//    let page=await context.newPage();
//    await page.goto("https://www.instagram.com/")
// })
// test("context fixtures",async({context})=>{
//   let page=await context.newPage();
//   await page.goto("https://www.instagram.com/")
// })