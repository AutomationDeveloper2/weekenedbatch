import {test} from "@playwright/test"
test.skip("test1",async({page})=>{

    test.slow()
   await page.goto("https://www.instagram.com/")
})
test.skip("test2",async({page})=>{
    test.setTimeout(600000)
    console.log("test2")
})
test.skip("test3",async({page})=>{

    console.log("test3")
})
test.describe("login",async()=>{
test("valid login",async({page})=>{

    console.log("valid login")
})
test("invalid login",async({page})=>{

    console.log("invalid login")
})  
})