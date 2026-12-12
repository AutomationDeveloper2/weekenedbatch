import {test} from "@playwright/test"
test("standard",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui/dropdown?sublist=0")
//by value
let country= page.locator("#select3")
country.selectOption({value:'India'})

let state=page.locator("#select5")
state.selectOption({label:'Rajasthan'})

let city=page.locator("//label[text()='City']/..//select")
city.selectOption({index:4})

})

test("multi-select",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui/dropdown/multiSelect?sublist=1")
let multiselect= page.locator("#select-multiple-native")
//by value
await multiselect.selectOption([{value:'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops'},
                          {value:'Mens Casual Premium Slim Fit T-Shirts '}])
// by label
// multiselect.selectOption([{label:'Mens Cotton Jacket...'},
//                           {label:'Mens Casual Slim Fit...'}])

//by index
// await multiselect.selectOption([{index:1},
//                          {index:2}])
  
//deselect
await multiselect.selectOption([{value:'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops'}])
await multiselect.selectOption([])
})

test("custom dropdown",async({page})=>{
await page.goto("https://demoqa.com/select-menu")
await page.locator("#selectOne").click()
await page.locator("//div[text()='Dr.']").click()
await page.waitForTimeout(2000)
})

test.only("autosuggestion",async({page})=>{
 await page.goto("https://www.amazon.in/")
 await page.locator("input#twotabsearchtextbox").fill("shoes")
 await page.locator("//div[@role='row']",{hasText:'s for woman'}).waitFor({state:'visible'})
let allsugg=await page.locator("//div[@role='row']",{hasText:'s for woman'}).all()
for(let suggestion of allsugg){
  let text= await suggestion.textContent()
  if(text.includes(" for woman"))
  {
    await suggestion.click()
    break;
  }
}
})