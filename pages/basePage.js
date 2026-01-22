class basePage {
    constructor(page) {
        this.page = page;
        this.URL = "https://kef.com.np/";
    }

    async goto(path = '') {
        await this.page.goto(`${this.URL}${path}`);
    }

    // Updated to handle locators directly
    async click(locator) {
        await locator.click();
    }

    async isVisible(selector) {
        return await this.page.isVisible(selector);
    }

    async type(selector, text) {
        await this.page.fill(selector, text);
    }
}

export default basePage;
