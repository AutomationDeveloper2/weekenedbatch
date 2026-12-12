import {test} from "@playwright/test"
test("keyboardaction",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
await page.locator("#name").click()
// await page.keyboard.type("AMRUTA")
await page.keyboard.insertText("amruta")
//press
await page.keyboard.press("Control+A")
await page.keyboard.press("Control+C")
await page.keyboard.press("Tab")
await page.keyboard.press("Control+V")

//down
await page.keyboard.down("Tab")
await page.keyboard.up("Tab")
await page.keyboard.press("Shift+A")
await page.waitForTimeout(2000)
})
