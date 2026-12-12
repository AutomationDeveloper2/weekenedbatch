import {test,expect} from "@playwright/test"
test("verify the title of page",async({page})=>{
  await page.goto("https://www.instagram.com/");
  await expect(page).toHaveTitle("Instagram");
  let pagetitle=  page.title();
  console.log(pagetitle)
})
test("verify the url of page",async({page})=>{
  await page.goto("https://www.instagram.com/");
  await expect(page).toHaveURL("https://www.instagram.com/");
  let pageurl= page.url();
  console.log(pageurl)
})

