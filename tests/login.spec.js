import { expect, test} from "@playwright/test"
import dotenv from "dotenv"
import LoginPage from "../pages/loginPage"
dotenv.config({override:true})
test("login+pom",async({page})=>{
let lp=new LoginPage(page);
await page.goto(process.env.URL)
await lp.username.fill(process.env.USERNAME)
await lp.password.fill(process.env.PASSWORD)
await lp.loginbutton.click()
})


// test("login+pom+ddt",async({page})=>{
// let lp=new LoginPage(page);
// await page.goto(data.url)
// await lp.username.fill(data.username)
// await lp.password.fill(data.password)
// await lp.loginbutton.click()
// })
// test("login+pommethod+ddt",async({page})=>{
// let lp=new LoginPage(page);
// lp.loginmethod(data.url,data.username,data.password)
// })
