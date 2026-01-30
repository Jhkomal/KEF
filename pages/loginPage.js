import basePage from "./basePage";
class LoginPage extends basePage{
    constructor(page){
        super(page);
    }

    get LoginButton(){
        return this.page.locator('(//button[contains(text(),"Login")])[1]')
    }

    get EmailInputField(){
        return this.page.locator('input[placeholder="example@gmail.com"]')
    }

    get PasswordInputField(){
        return this.page.locator('(//input[@name="password"])')
    }

    get SignInButton(){
        return this.page.locator('(//button[@type="submit"]//span[text()="Sign In"])')
    }

    async SignInForValidCredentials(email,password){
        await this.type(this.EmailInputField, email);
        await this.type(this.PasswordInputField, password);
        await this.click(this.SignInButton);
    }
}

export default LoginPage;
