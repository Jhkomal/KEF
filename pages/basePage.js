class basePage {
    constructor(page) {
        this.page = page;
        this.URL = "https://kef.com.np/";
    }

    async goto(path = '') {
        await this.page.goto(`${this.URL}${path}`);
    }

    async click(locator) {
        await locator.click();
    }

    async isVisible(locator) {
        return await locator.isVisible();
    }

    async type(locator, text) {
        await locator.fill(text);
    }

    async select(locator, value) {
        await locator.selectOption(value);
    }
}

export default basePage;
