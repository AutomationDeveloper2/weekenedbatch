import {test,expect} from "@playwright/test"
test("getByAltText",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    let logo=page.getByAltText("Tricentis Demo Web Shop",{exact:true})
    await expect(logo).toBeVisible()  
})
test("getByText",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    let text= await page.getByText("Featured products").textContent()
    console.log(text)
  // await  expect(text).toBeVisible()
})
test.only("getByRole",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    await page.getByRole('textbox', { name: 'q' }).click();
    await page.getByRole("link",{name:'Register'}).click();
    await page.getByRole("radio", { name: 'Male', exact: true }).click();
     await page.getByRole("radio", { name: 'Female', exact: true }).click();
     await page.getByRole("textbox", { name: 'First name'}).fill("12345");
     await page.waitForTimeout(3000)


})
test("getByLabel",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    await page.getByRole("link",{name:'Register'}).click();
    await page.getByLabel("First name:").fill("Amruta")
    await page.getByLabel("Last name:").fill("R")
    await page.getByLabel("Email:").fill("abc@gmail.com")  
})
test("getByplaceHolder",async({page})=>{
    await page.goto("https://www.flipkart.com/")
    await page.getByPlaceholder("Search for Products, Brands and More").first().fill("iphone")
    await page.waitForTimeout(2000)
})
test("getByTitle",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    await page.getByTitle("Show details for Build your own cheap computer").first().click()
    await page.waitForTimeout(2000)
})
test("getByTestId",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.getByTestId("username").fill("amruta")
    await page.waitForTimeout(2000)
})