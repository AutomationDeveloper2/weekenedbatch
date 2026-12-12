import {expect, test} from "@playwright/test"
import console from "node:console"
import { promises } from "node:dns"

test("hardcoded",async({page})=>{
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
await page.waitForTimeout(2000)
await page.locator("//input[@name='username']").fill("Admin")
await page.waitForTimeout(2000)
await page.locator("//input[@name='password']").fill("admin123")
await page.waitForTimeout(2000)
await page.locator("//button[@type='submit']").click()
})

test("explicitwait",async({page})=>{
 await page.goto("https://www.amazon.in/")
 await page.locator("input#twotabsearchtextbox").fill("shoes")
//await page.locator("//div[@role='row']",{hasText:'s for woman'}).waitFor()
// await page.locator("//div[@role='row']").first().waitFor({timeout:2000})
// await page.locator("//div[@role='row']").first().waitFor({state:'visible'})
await page.waitForSelector("//div[@role='row']")
 let autosuggestion=await 
 page.locator("//div[@role='row']").allInnerTexts()
console.log(autosuggestion)
})
test("page",async({page})=>{
 await page.goto("https://the-internet.herokuapp.com/login")
 await page.locator("#username").fill("tomsmith")
 await page.locator("#password").fill("SuperSecretPassword!")
 await Promise.all([
     page.locator("[type='submit']").click(),
     page.waitForNavigation()
 ])
 await expect(page).toHaveURL(/secure/)
})
test("waitforloadstate",async({page})=>{
 await page.goto("https://www.amazon.in/")
 await page.locator("#nav-cart-count").click()
// await page.waitForLoadState("domcontentloaded")
// await page.waitForLoadState("load")
await page.waitForLoadState("networkidle")
 await expect(page).toHaveURL(/cart/)
})

test.only("waitforevent",async({page})=>{
 await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
 await page.locator("#writeArea").fill("hi im downloading")

 let [documentfile]=await Promise.all([
    page.waitForEvent('download'),
    page.locator("#downloadButton").click()
 ])
 console.log(await documentfile.path())
})

test("custom",async({page})=>{
 await page.goto("https://www.amazon.in/")
 await page.locator("#nav-cart-count").click()

 await page.waitForFunction(()=>{
    return document.readyState==='complete'
 })
 await expect(page).toHaveURL(/cart/)
})
test("custom1",async({page})=>{
 await page.goto("https://www.amazon.in/")
 await page.locator("input#twotabsearchtextbox").fill("shoes")

 await page.waitForFunction(()=>{
     let ele=document.querySelectorAll(".s-suggestion-container")
    return ele.length>1
 })
 let autosuggestion=await page.locator("//div[@role='row']").allInnerTexts()
console.log(autosuggestion)
})