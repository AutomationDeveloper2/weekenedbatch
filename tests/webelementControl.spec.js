import {test} from "@playwright/test"
test("fill",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
await page.locator("input#small-searchterms").fill("hello")
await page.waitForTimeout(3000)
await page.locator("input#small-searchterms").fill("laptop")
})
test("type",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
await page.locator("input#small-searchterms").type("hello")
await page.waitForTimeout(3000)
await page.locator("input#small-searchterms").type("laptop")
})
test("clear and click",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
await page.locator("input#small-searchterms").type("hello")
await page.waitForTimeout(3000)
await page.locator("input#small-searchterms").clear()
await page.locator("input#small-searchterms").fill("mobile")
await page.locator(".button-1.search-box-button").click()
})

test("innerText",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
// let textofelement=await page.locator
// ("//h2[@class='product-title']/..//a[text()='$25 Virtual Gift Card']").innerText()
// console.log(textofelement)
let alltext= page.locator(".product-title")
console.log(alltext)
//console.log(await alltext.nth(2).innerText())
// let count=await alltext.count()
// for(let i=0;i<count;i++)
// {
//     console.log(await alltext.nth(i).innerText())
// }
})
test("textcontent",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
// let textofelement=await page.locator
// ("//h2[@class='product-title']/..//a[text()='$25 Virtual Gift Card']").textcontent()
// console.log(textofelement)
let alltext= page.locator(".product-title")
//console.log(await alltext.nth(2).textcontent())
let count=await alltext.count()
for(let i=0;i<count;i++)
{
    console.log(await alltext.nth(i).textContent())
}
})

test("inputvalue",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
let data= page.locator("input#small-searchterms")
await data.fill("hello")
console.log(await data.inputValue())
})

test("allinnerText",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
let alltext=await page.locator(".product-title").allInnerTexts()
console.log(alltext)
})
test("allTextcontent",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
let alltext=await page.locator(".product-title").allTextContents()
console.log(alltext)
})

test("all",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
let alltext= await page.locator(".product-title").all()
for(let text of alltext){
    console.log(await text.innerText())
}
})

test("all1",async({page})=>{
await page.goto("https://www.saucedemo.com/")
await page.getByRole("textbox",{name:'Username'}).fill("standard_user")
await page.getByRole("textbox",{name:'Password'}).fill("secret_sauce")
await page.getByRole("button",{name:'Login'}).click()
let allbutton=await page.locator(".btn_inventory").all()
// console.log(allbutton)
for(let button of allbutton){
    await button.click()
}
await page.waitForTimeout(4000)
})

test("getAttribute",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
let textfield= page.locator("input#small-searchterms")
console.log(await textfield.getAttribute("type"))
console.log(await textfield.getAttribute("class"))
console.log(await textfield.getAttribute("autocomplete"))
})

test("isvisible",async({page})=>{
await page.goto("https://www.saucedemo.com/")
await page.getByRole("textbox",{name:'Username'}).fill("standard_user")
await page.getByRole("textbox",{name:'Password'}).fill("secret_sauce")
await page.getByRole("button",{name:'Login'}).click()
let img=page.getByAltText("Sauce Labs Backpack");
await page.waitForTimeout(2000)
console.log(await img.isVisible())
})

test("isenabled",async({page})=>{
await page.goto("https://www.instagram.com/")
// await page.locator("[name='email']").fill("standard_user")
// await page.locator("[name='pass']").fill("secret_sauce")
let button= page.locator("[aria-label='Log In']")
await page.waitForTimeout(2000)
console.log(await button.isEnabled())
})
test("isdisabled",async({page})=>{
await page.goto("https://www.instagram.com/")
// await page.locator("[name='email']").fill("standard_user")
// await page.locator("[name='pass']").fill("secret_sauce")
let button= page.locator("[aria-label='Log In']")
await page.waitForTimeout(2000)
console.log(await button.isDisabled())
})
test("iseditable",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
 let textfield=page.locator("input#small-searchterms")
 await page.waitForTimeout(2000)
 console.log(await textfield.isEditable())
})

test("check and uncheck",async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/")
//radio
//await page.locator("#female").check()

//checkbox
// await page.locator("#monday").check()
// await page.locator("#tuesday").check()
// await page.waitForTimeout(2000)
// await page.locator("#monday").uncheck()
// await page.locator("#tuesday").uncheck()
let days=await
 page.locator("//label[text()='Days:']/..//input[@class='form-check-input']").all()
for(let d of days)
{
    await d.check()
    await page.waitForTimeout(2000)
}
})
test("ischecked",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
console.log(await page.locator("#pollanswers-1").isChecked())//false
await page.locator("#pollanswers-1").check()
 console.log(await page.locator("#pollanswers-1").isChecked())//true
})
test.only("waitfor",async({page})=>{
await page.goto("https://www.saucedemo.com/")
await page.getByRole("textbox",{name:'Username'}).fill("standard_user")
await page.getByRole("textbox",{name:'Password'}).fill("secret_sauce")
await page.getByRole("button",{name:'Login'}).click()
let img=page.getByAltText("Sauce Labs Backpack");
await page.getByAltText("Sauce Labs Backpack").waitFor({state:'visible',timeout:5000})
console.log(await img.isVisible())
})
