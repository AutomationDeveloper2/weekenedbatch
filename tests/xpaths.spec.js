import {test,expect} from "@playwright/test"

test("xpathByAttribute",async({page})=>{
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
await page.locator("//input[@name='username']").fill("Admin")
await page.locator("//input[@name='password']").fill("admin123")
await page.locator("//button[@type='submit']").click()
await page.waitForTimeout(2000)
})
test("xpathByText",async({page})=>{
await page.goto("https://www.saucedemo.com/")
await page.getByRole("textbox",{name:'Username'}).fill("standard_user")
await page.getByRole("textbox",{name:'Password'}).fill("secret_sauce")
await page.getByRole("button",{name:'Login'}).click()
await page.locator("//div[text()='Sauce Labs Backpack']").click()
await page.waitForTimeout(2000)
})
test("xpathByContains",async({page})=>{
await page.goto("https://www.amazon.in/")
await page.locator("//input[contains(@placeholder,'Search')]").fill("iphone")
await page.locator("//input[contains(@id,'nav-search')]").click()
await page.locator("//span[contains(text(),'iPhone 17 Pro 256 GB: 15.93 cm (6.3″)')]")
.first().click()
await page.waitForTimeout(2000)
})
test("xpathByMutipleAttribute",async({page})=>{
await page.goto("https://en.wikipedia.org/wiki/Main_Page")
await page.locator
("//input[@name='search' and @placeholder='Search Wikipedia' and @title='Search Wikipedia [alt-f]']").fill("hello")
await page.waitForTimeout(2000)
})
test("xpathBySurrounding",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/gift-cards")
await page.locator
("//a[text()='$25 Virtual Gift Card']/../..//input[@value='Add to cart']").
click()
await page.waitForTimeout(2000)
})
test("xpathBySurrounding1",async({page})=>{
await page.goto("https://www.easemytrip.com/")
await page.locator("input#ddate").click()
await page.locator("//div[text()='Nov 2026']/../..//li[text()='25']").click()
await page.waitForTimeout(2000)
})
test("xpathByStartsWith",async({page})=>{
await page.goto("https://www.amazon.in/")
await page.locator("//input[starts-with(@placeholder,'Search Amazon')]").fill("iphone")
await page.locator("//input[starts-with(@id,'nav')]").click()
await page.locator("//span[starts-with(text(),'iPhone 17 Pro 256 GB: 15.93 cm')]")
.first().click()
await page.waitForTimeout(2000)
})
test("xpathByindex",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
//await page.locator("(//input[@value='Add to cart'])[3]").click()
//await page.locator("(//input[@value='Add to cart'])[last()]").click()
// await page.locator("(//input[@value='Add to cart'])[position()=4]").click()
let text= page.locator("//h2[normalize-space(text())='Welcome to our store']");
await expect(text).toBeVisible()
await page.waitForTimeout(4000)
})

test.only("xpathByaxes",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
await page.locator("//input[@id='small-searchterms']/following-sibling::input").click()
await page.waitForTimeout(4000)
})
import {test} from "@playwright/test"
import Login from "../pages/loginpage"
import data from "../testdata/saucedata.json"

test("logintestcase+pom",async({page})=>{
    //creating object of pom class
    let LoginPage=new Login(page)
    await page.goto("https://practicetestautomation.com/practice-test-login/")
    await LoginPage.username.fill("student")
    await LoginPage.password.fill("Password123")
    await LoginPage.loginbutton.click()
})

test("logintestcase+pommethod",async({page})=>{
    //creating object of pom class
    let LoginPage=new Login(page)
   await 
   LoginPage.loginMethod("https://practicetestautomation.com/practice-test-login/","student","Password123")
})

test("pom+ddt login",async({page})=>{
    //creating object of pom class
    let LoginPage=new Login(page)
        let url=data.url
        let username=data.username
        let password=data.password
        await page.goto(url)
        await LoginPage.username.fill(username)
        await LoginPage.password.fill(password)
        await LoginPage.loginbutton.click()
})
test.only("logintestcase+pommethod+ddt",async({page})=>{
    //creating object of pom class
    let LoginPage=new Login(page)
      let url=data.url
      let username=data.username
      let password=data.password
   await LoginPage.loginMethod(url,username,password)
})