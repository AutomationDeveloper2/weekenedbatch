import {test} from "@playwright/test"

test("click",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/button?sublist=0")
    //locator based
    await page.locator("#btn").click()
    await page.waitForTimeout(2000)

     await page.goto("https://demoapps.qspiders.com/ui/button/buttonRight?sublist=1")
    // await page.locator("#btn_a").click({button:'right',clickCount:2,delay:1000})
    // await page.getByText("Yes").click()
    // await page.waitForTimeout(2000)
    let button=await page.locator("#btn_a").boundingBox() 
     await page.mouse.click
     (button.x+button.width/2,button.y+button.height/2,{button:'right'})
     await page.getByText("Yes").click()
})
test("doubleClick",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui/button/buttonDouble?sublist=2")
// await page.locator("#btn_a").click({clickCount:2})
   await page.locator("#btn_a").dblclick()

   //mouse action 
   let button=await page.locator("#btn_a").boundingBox()
//await page.mouse.click(button.x+button.width/2,button.y+button.height/2,{clickCount:2})
    await page.mouse.dblclick(button.x+button.width/2,button.y+button.height/2)
})
test("click and hold",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui/clickHold?sublist=0")
// await page.locator("#circle").hover()
let circle=await page.locator("#circle").boundingBox()
await page.mouse.move(circle.x+circle.width/2,circle.y+circle.height/2)
await page.mouse.down()
await page.waitForTimeout(5000)
await page.mouse.up()
})
test("scrolling",async({page})=>{
// await page.goto("https://demoapps.qspiders.com/ui/scroll/newTabVertical")
// await page.mouse.wheel(0,1000)
// await page.waitForTimeout(2000)
// //up
// await page.mouse.wheel(0,-500)

await page.goto("https://doodles.google/")
await page.locator("#monthDropdown").scrollIntoViewIfNeeded()
await page.waitForTimeout(2000)
})

test.only("drag and drop",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2")
// let sourcelement= page.locator("//div[text()='Mobile Charger']")
// let targetelement=page.locator("//div[text()='Mobile Accessories']/parent::div")
// //1 way //locator based method 
// await sourcelement.dragTo(targetelement)
// await page.waitForTimeout(5000)

//mouse(move,up,down)
let box=await page.locator("//div[text()='Mobile Charger']").boundingBox()
await page.mouse.move(box.x+box.width/2,box.y+box.height/2)
await page.mouse.down()
let box1=await page.locator("//div[text()='Mobile Accessories']/parent::div").boundingBox()
await page.mouse.move(box1.x+box1.width/2,box1.y+box1.height/2)
await page.mouse.up()
await page.waitForTimeout(5000)
})

