# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: screenshot.spec.js >> screenbyconfig
- Location: tests\screenshot.spec.js:12:6

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected: "https://www.saucedemo.com/inventory.html"
Received: "https://www.saucedemo.com/"
Timeout:  5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    14 × locator resolved to <html lang="en">…</html>
       - unexpected value "https://www.saucedemo.com/"

```

```yaml
- text: Swag Labs
- main:
  - form "Login":
    - textbox "Username": standard_user1
    - textbox "Password": secret_sauce
    - alert:
      - button "Dismiss error"
      - text: "Epic sadface: Username and password do not match any user in this service"
    - button "Login"
  - heading "Accepted usernames are:" [level=4]
  - text: standard_user locked_out_user problem_user performance_glitch_user error_user visual_user
  - heading "Password for all users:" [level=4]
  - text: secret_sauce
```

# Test source

```ts
  1  | import {expect, test} from "@playwright/test"
  2  | 
  3  | test("screenshot",async({page})=>{
  4  |    await page.goto("https://demowebshop.tricentis.com/")
  5  |   let timestamp= Date.now()
  6  |    await page.screenshot({path:'screenshot/demo'+timestamp+'.png',fullPage:true})
  7  | //webelement
  8  | let logo= page.getByAltText("Tricentis Demo Web Shop")
  9  | await logo.screenshot({path:'screenshot/logo'+timestamp+'.png'})
  10 | 
  11 | })
  12 | test.only("screenbyconfig",async({page})=>{
  13 | await page.goto("https://www.saucedemo.com/")
  14 | await page.getByRole("textbox",{name:'Username'}).fill("standard_user1")
  15 | await page.getByRole("textbox",{name:'Password'}).fill("secret_sauce")
  16 | await page.getByRole("button",{name:'Login'}).click()
> 17 | await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
     |                    ^ Error: expect(page).toHaveURL(expected) failed
  18 | })
  19 | 
  20 | // use: {
  21 | //     screenshot:'only-on-failure',
  22 | //     video:'retain-on-failure',
  23 | //     actionTimeout:30000,
  24 | //     /* Base URL to use in actions like `await page.goto('')`. */
  25 | //     // baseURL: 'http://localhost:3000',
  26 | //     /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
  27 | //     trace: 'retain-on-failure',
  28 | //     testIdAttribute:"data-test",
  29 | //   },
```