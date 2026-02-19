class BasePage {
    constructor() {
        this.timeout = 10000;
    }

    async waitForElement(selector, timeout = this.timeout) {
        const element = await $(selector);
        await element.waitForDisplayed({ timeout });
        return element;
    }

    async clickElement(selector) {
        const element = await this.waitForElement(selector);
        await element.click();
    }

    async setText(selector, text) {
        const element = await this.waitForElement(selector);
        await element.clearValue();
        await element.setValue(text);
    }

    async getText(selector) {
        const element = await this.waitForElement(selector);
        return await element.getText();
    }

    async isElementDisplayed(selector) {
        try {
            const element = await $(selector);
            return await element.isDisplayed();
        } catch (error) {
            return false;
        }
    }

    async takeScreenshot(name) {
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const filename = `./screenshots/${name}_${timestamp}.png`;
        await driver.saveScreenshot(filename);
        return filename;
    }

    // Seletores multiplataforma
    getSelector(android, ios) {
        return driver.isAndroid ? android : ios;
    }
}

module.exports = BasePage;