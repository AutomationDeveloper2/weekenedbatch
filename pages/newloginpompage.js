class LoginPage
{
    constructor(page){
        this.page=page;
        this.username=page.locator("#user-name")
        this.password=page.locator("#password")
        this.loginbutton=page.locator("#login-button")
        this.assertion=page.locator(".app_logo")
    }
     async loginmethod(Url,US,Pwd){
        await this.page.goto(Url)
       await  this.username.fill(US)
      await   this.password.fill(Pwd)
      await   this.loginbutton.click()
      await   this.loginbutton.click()
    }
}
export default LoginPage