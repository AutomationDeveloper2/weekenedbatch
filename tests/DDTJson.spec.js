import {expect, test} from "@playwright/test"
import data from "../testdata/data.json"
// test("singledata",async()=>{
// console.log(data.url)
// console.log(data.username)
// console.log(data.password)
// console.log(data.assertion)
// })

// test("sauceloginwithsingledata",async({page})=>{

//   let Url= data.url
//   let Username=data.username
//   let Password=data.password
//   let Assertion=data.assertion
//   await page.goto(Url)
//   await page.locator("#user-name").fill(Username)
//   await page.locator("#password").fill(Password)
//    await page.locator("#login-button").click()
//    await expect(page).toHaveURL(Assertion)
// })

// for(const d of data){
// test(`multipledata ${d.id}`,async()=>{
// console.log(d.url)
// console.log(d.username)
// console.log(d.password)
// console.log(d.assertion)
// })
// }

// for(const d of data){
// test(`sauceloginwithmultipledata ${d.id}`,async({page})=>{
//   let Url= d.url
//   let Username=d.username
//   let Password=d.password
//   let Assertion=d.assertion
//   await page.goto(Url)
//   await page.locator("#user-name").fill(Username)
//   await page.locator("#password").fill(Password)
//    await page.locator("#login-button").click()
//    await expect(page).toHaveURL(Assertion)
// })
// }


test.describe.only("validinvalid",()=>{
for(const d of data.valid){
test(`sauceloginwithvalid${d.id}`,async({page})=>{
  let Url= d.url
  let Username=d.username
  let Password=d.password
  let Assertion=d.assertion
  await page.goto(Url)
  await page.locator("#user-name").fill(Username)
  await page.locator("#password").fill(Password)
   await page.locator("#login-button").click()
   await expect(page).toHaveURL(Assertion)
})
}

for(const d of data.invalid){
test(`sauceloginwithinvalid ${d.id}`,async({page})=>{
  let Url= d.url
  let Username=d.username
  let Password=d.password
  let Assertion=d.assertion
  await page.goto(Url)
  await page.locator("#user-name").fill(Username)
  await page.locator("#password").fill(Password)
   await page.locator("#login-button").click()
   await expect(page).toHaveURL(Assertion)
})
}
})



