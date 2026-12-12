
import {test} from "@playwright/test"
test("xpathByAttribute",async({page})=>{
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
await page.locator("//input[@name='username']").fill("Admin")
await page.locator("//input[@name='password']").fill("admin123")
await page.locator("//button[@type='submit']").click()
await page.waitForTimeout(3000)
})
test("xpathByText",async({page})=>{
await page.goto("https://www.saucedemo.com/")
await page.locator("//input[@id='user-name']").fill("standard_user")
await page.locator("//input[@id='password']").fill("secret_sauce")
await page.locator("//input[@id='login-button']").click()
await page.waitForTimeout(3000)
await page.locator("//div[text()='Sauce Labs Backpack']").click()
await page.waitForTimeout(3000)
})
test("xpathBycontains",async({page})=>{
await page.goto("https://www.amazon.in/")
await page.locator("//input[contains(@id,'twotabsearch')]").fill("mobile")
await page.locator("//input[contains(@id,'nav-search')]").click()
await page.locator("//span[contains(text(),'vivo X Fold6 (Nebula Teal, 12GB RAM, 512GB Storage)')]").click()
await page.waitForTimeout(3000)
})
test("xpathBymultipleAttribute",async({page})=>{
await page.goto("https://en.wikipedia.org/wiki/Main_Page")
await page.locator("//input[@name='search' and @title='Search Wikipedia [alt-f]']").fill("mobile")
await page.waitForTimeout(3000)
})
test("xpathBysurrounding",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/gift-cards")
await page.locator("//a[text()='$5 Virtual Gift Card']/../..//input[@type='button']").click()
await page.waitForTimeout(3000)
})
test("xpathBystart-With",async({page})=>{
await page.goto("https://www.amazon.in/")
await page.locator("//input[starts-with(@id,'twotab')]").fill("mobile")
await page.locator("//input[starts-with(@id,'nav')]").click()
await page.locator("//span[starts-with(text(),'vivo X Fold6 (Nebula Teal, 12GB RAM, 512GB Storage)')]").click()
await page.waitForTimeout(3000)
})
test.only("xpathByindex",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
// await page.locator("(//input[@value='Add to cart'])[l]").click()
// await page.locator("(//input[@value='Add to cart'])[last()]").click()
// await page.locator("(//input[@value='Add to cart'])[position()=4]").click()
await page.locator("(//a[normalize-space(text())='Books'])[3]").click()
})


// test.only("xpathbyposition", async ({ page }) => {
//     await page.goto("https://www.saucedemo.com/")
//     await page.locator("//input[@id='user-name']").fill("standard_user")
//     await page.locator("//input[@id='password']").fill("secret_sauce")
//     await page.locator("//input[@id='login-button']").click()

//     // wait for the products to load
//     await page.locator("(//button[text()='Add to cart'])[1]").waitFor()

//     // all 6 buttons, found by something that doesn't change after a click
//     let buttons = await page.locator("//div[@class='inventory_item']//button").all()
//     console.log("Total buttons:", buttons.length)   // prints 6

//     // skip the first 4, click the last 2
//     for (let btn of buttons.slice(4)) {
//         await btn.click()
//     }

//     console.log("Cart badge:", await page.locator(".shopping_cart_badge").textContent())   // prints 2
//     await page.pause()
// })

