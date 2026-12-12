import { expect, test} from "@playwright/test"
test("withoutAsserrtion",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
let actualurl=page.url()
if(actualurl=="https://excalidraw.com/")
{
    console.log("pass")
}
else{
     console.log("fail")
}
})
test("auto-retrying",async({page})=>{
await page.goto("https://www.saucedemo.com/")
await page.locator("//input[@id='user-name']").fill("standard_user")
await page.locator("//input[@id='password']").fill("secret_sauce")
await page.locator("//input[@id='login-button']").click()
// await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")

await expect(page).toHaveURL(/inventory/)
await expect(page).toHaveTitle("Swag Labs")

await page.locator("//div[text()='Sauce Labs Bolt T-Shirt']").click()
await page.locator("#add-to-cart").click()

let cart=page.locator("#shopping_cart_container")
await expect(cart).toBeVisible()
await cart.click()

await expect(page.locator("//div[text()='Sauce Labs Bolt T-Shirt']"))
.toHaveText("Sauce Labs Bolt T-Shirt")

await expect(page.locator("//div[text()='Sauce Labs Bolt T-Shirt']"))
.toContainText("Sauce Labs")

await page.locator("#checkout").click()
let firstname=page.locator("#first-name")
await firstname.fill("amruta")
await expect(firstname).toHaveValue("amruta")
})

test("non-retrying",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")

let urlofapp=page.url()
expect(urlofapp).toBe("https://demowebshop.tricentis.com/")

let titleofapp=page.title()
expect(titleofapp).toBe("Demo Web Shop")

let text=await page.locator("//a[.='$25 Virtual Gift Card']").innerText()
expect(text).toBe("$25 Virtual Gift Card")

expect(urlofapp).toContain("demowebshop")

expect(urlofapp).toMatch(/demowebshop/)

let links =await page.locator("//a").count()
expect(links).toBeGreaterThan(10)

let status=10
expect(status).toBeTruthy()

let name="nishant"
expect(name).toBeUndefined()
})
test("negative assertion",async({page})=>{
await page.goto("https://www.saucedemo.com/")
await page.locator("//input[@id='user-name']").fill("standard_user")
await page.locator("//input[@id='password']").fill("secret_sauce")
await page.locator("//input[@id='login-button']").click()
await expect(page).not.toHaveURL(/amruta/)

let cart=page.locator("#shopping_cart_container")
await expect(cart).not.toBeVisible()
})
test.only("soft assertion",async({page})=>{
await page.goto("https://www.saucedemo.com/")
await page.locator("//input[@id='user-name']").fill("standard_user")
await page.locator("//input[@id='password']").fill("secret_sauce")
await page.locator("//input[@id='login-button']").click()

await expect.soft(page,'the invertory is not present in the url so we are not in home ')
.toHaveURL(/amruta/)//fail

let cart=page.locator("#shopping_cart_container")
await expect.soft(cart).toBeVisible()//pass

let status=0
expect.soft(status).toBeTruthy()//fail

let name="hi"
expect.soft(name).toBeUndefined()//fail
})