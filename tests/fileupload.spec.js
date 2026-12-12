import { expect,test} from "@playwright/test"
import path from "path"
test("fileupload",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    //local system 
    //single file 
    // await page.locator("#singleFileInput").setInputFiles("C:/Users/Qsp/Documents/playwright/Fixture.pdf")
    // await page.locator("//button[text()='Upload Single File']").click()
    // await expect(page.locator("#singleFileStatus")).toContainText("Fixture.pdf")

    // //mutiple 
    // await page.locator("#multipleFilesInput").setInputFiles(["C:/Users/Qsp/Documents/playwright/html.pdf",
    //     "C:/Users/Qsp/Documents/playwright/Frame.pdf"
    // ])
    //  await page.locator("//button[text()='Upload Multiple Files']").click()
    //  await expect(page.locator("#multipleFilesStatus")).toHaveText(/html\.pdf[\s\S]*Frame\.pdf/)

    //from project 
     //single file 
    await page.locator("#singleFileInput").setInputFiles(path.join(__dirname,"../upload/demo.txt"))
    await page.locator("//button[text()='Upload Single File']").click()
    await expect(page.locator("#singleFileStatus")).toContainText("demo.txt")

// //mutiple 
    await page.locator("#multipleFilesInput").setInputFiles([path.join(__dirname,"../upload/demo.txt"),
     path.join(__dirname,"../upload/playwright.txt")   
    ])
     await page.locator("//button[text()='Upload Multiple Files']").click()
     await expect(page.locator("#multipleFilesStatus")).toHaveText(/demo\.txt[\s\S]*playwright\.txt/)
})