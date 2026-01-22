import basePage from './basePage.js';

class RegisterPage extends basePage {
    constructor(page) {
        super(page);
    }

    get signupButton() {
        // Return a Locator object for the Sign Up button
        return this.page.locator('//div/button[contains(text(),"Sign Up")]');
    }

    async clickSignup() {
        // Click directly on the locator object
        await this.click(this.signupButton);
    }
}

export default RegisterPage;
