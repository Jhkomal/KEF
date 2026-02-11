import basePage from './basePage.js';

class RegisterPage extends basePage {
    constructor(page) {
        super(page);
    }

    get signupButton() {
        return this.page.locator('//div/button[contains(text(),"Sign Up")]');
    }

    get companyNameInput() {
        return this.page.locator('//input[contains(@name,"companyName")]');
    }

    get emailInput() {
        return this.page.locator('//input[contains(@name,"email")]');
    }

    get passwordInput() {
        return this.page.locator('//input[contains(@name,"password")]');
    }

    get confirmPasswordInput() {
        return this.page.locator('//input[contains(@name,"confirmPassword")]');
    }

    get phoneNumberInput() {
        return this.page.locator('//input[contains(@placeholder,"phone")]');
    }

    get provinceDropdown() {
        return this.page.getByRole('combobox').filter({ hasText: 'Select Province' });
    }

    get districtDropdown() {
        return this.page.getByRole('combobox').filter({ hasText: 'Select District' });
    }

    get municipalityDropdown() {
        return this.page.getByRole('combobox').filter({ hasText: 'Select Municipality' });
    }

    get termsCheckbox() {
        return this.page.locator('//input[@type="checkbox"]');
    }

    get createAccountButton() {
        return this.page.locator('//button[span[contains(text(),"Create Account")]]');
    }

    generateUniqueCompanyName(baseName = 'Company') {
        const timestamp = Date.now();
        return `${baseName}_${timestamp}`;
    }

    generateUniqueEmail(baseEmail = 'user') {
        const timestamp = Date.now();
        return `${baseEmail}${timestamp}@yopmail.com`;
    }

    async navigateToSignUp() {
        await this.click(this.signupButton);
    }

    async registerNewUser(companyName, email, password, confirmPassword, phoneNumber) {
        await this.type(this.companyNameInput, companyName);
        await this.type(this.emailInput, email);
        await this.type(this.passwordInput, password);
        await this.type(this.confirmPasswordInput, confirmPassword);
        await this.type(this.phoneNumberInput, phoneNumber);
    }

    async selectDropdown(dropdownLocator, optionText) {
        await dropdownLocator.click();

        const option = this.page.getByRole('option', { name: optionText });
        await option.waitFor({ state: 'visible' });
        await option.click();
        await this.page.waitForLoadState('networkidle');
    }

    async fillLocations(province, district, municipality) {
        await this.selectDropdown(this.provinceDropdown, province);
        await this.selectDropdown(this.districtDropdown, district);
        await this.selectDropdown(this.municipalityDropdown, municipality);

        await this.click(this.termsCheckbox);
        await this.click(this.createAccountButton);
    }

    async completeRegistration(
        companyName = null, 
        email = null, 
        password,
        confirmPassword,
        phoneNumber,
        province,
        district,
        municipality
    ) {
        const uniqueCompanyName = companyName || this.generateUniqueCompanyName();
        const uniqueEmail = email || this.generateUniqueEmail();
        
        await this.registerNewUser(
            uniqueCompanyName,
            uniqueEmail,
            password,
            confirmPassword,
            phoneNumber
        );

        await this.fillLocations(province, district, municipality);
        return { companyName: uniqueCompanyName, email: uniqueEmail };
    }
}

export default RegisterPage;