import {test} from "@playwright/test"
test("cssSelector",async({page})=>{
await page.goto("https://www.saucedemo.com/")
//tagname+id 0r id
await page.locator("input#user-name").fill("standard_user")
//tagname+att or att
await page.locator("[name='password']").fill("secret_sauce")
//tagname +class 0r classname
await page.locator("input.submit-button").click()
await page.waitForTimeout(2000)
})