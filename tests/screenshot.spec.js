import {expect, test} from "@playwright/test"

test("screenshot",async({page})=>{
   await page.goto("https://demowebshop.tricentis.com/")
  let timestamp= Date.now()
   await page.screenshot({path:'screenshot/demo'+timestamp+'.png',fullPage:true})
//webelement
let logo= page.getByAltText("Tricentis Demo Web Shop")
await logo.screenshot({path:'screenshot/logo'+timestamp+'.png'})

})
test.only("screenbyconfig",async({page})=>{
await page.goto("https://www.saucedemo.com/")
await page.getByRole("textbox",{name:'Username'}).fill("standard_user1")
await page.getByRole("textbox",{name:'Password'}).fill("secret_sauce")
await page.getByRole("button",{name:'Login'}).click()
await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
})

// use: {
//     screenshot:'only-on-failure',
//     video:'retain-on-failure',
//     actionTimeout:30000,
//     /* Base URL to use in actions like `await page.goto('')`. */
//     // baseURL: 'http://localhost:3000',
//     /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
//     trace: 'retain-on-failure',
//     testIdAttribute:"data-test",
//   },