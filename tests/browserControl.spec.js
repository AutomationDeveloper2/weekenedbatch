import {chromium, test} from "@playwright/test"
test("browserControl",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
let size=page.viewportSize()
console.log(size)
await page.waitForTimeout(2000)
await page.setViewportSize({width:800,height:500})
await page.waitForTimeout(2000)
 let size1=page.viewportSize()
console.log(size1)
console.log(await page.title())
console.log(page.url())
})
test("context",async({browser})=>{
let context1=await browser.newContext()
let page1=await context1.newPage()
await page1.goto("https://demowebshop.tricentis.com/")
console.log(await context1.cookies())
await page1.waitForTimeout(2000)

let context2=await browser.newContext()
let page2=await context2.newPage()
 await page2.goto("https://www.flipkart.com/")
console.log(await context2.cookies())
await page2.waitForTimeout(2000)
})
test("browserControls1",async()=>{
    let browser=await chromium.launch()
    let context=await browser.newContext()
    let page =await context.newPage()
    await page.goto("https://demowebshop.tricentis.com/")
    await browser.close()
})
test.only("screenshot",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
   // await page.screenshot({path:"screeshot/ss.png"})
    let time=new Date().getTime()
    await page.screenshot({path:`screenshot/ss-${time}.png`})
})


