import basePage from './basePage.js';

class RegisterPage extends basePage {
    constructor(page) {
        super(page);
    }

    get signupButton() {
        return this.page.locator('//div/button[contains(text(),"Sign Up")]');
    }

    async clickSignup() {
        await this.click(this.signupButton);
    }
}

export default RegisterPage;
