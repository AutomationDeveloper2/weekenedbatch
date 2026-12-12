class LoginPage
{
    constructor(page){
        this.page=page;
        this.username=page.locator("#user-name")
        this.password=page.locator("#password")
        this.loginbutton=page.locator("#login-button")
    }
}
export default LoginPage