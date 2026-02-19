const BasePage = require('./BasePage');

class FormsPage extends BasePage {
    constructor() {
        super();
        
        this.selectors = {
            formsTab: this.getSelector(
                '//android.widget.TextView[@text="Forms"]',
                '//XCUIElementTypeStaticText[@name="Forms"]'
            ),
            inputField: this.getSelector(
                '~text-input',
                '~text-input'
            ),
            inputResult: this.getSelector(
                '~input-text-result',
                '~input-text-result'
            ),
            switch: this.getSelector(
                '~switch',
                '~switch'
            ),
            switchResult: this.getSelector(
                '~switch-text',
                '~switch-text'
            ),
            dropdown: this.getSelector(
                '~Dropdown',
                '~Dropdown'
            ),
            dropdownOption1: this.getSelector(
                '//android.widget.TextView[@text="webdriver.io is awesome"]',
                '//XCUIElementTypeStaticText[@name="webdriver.io is awesome"]'
            ),
            activeButton: this.getSelector(
                '~button-Active',
                '~button-Active'
            ),
            inactiveButton: this.getSelector(
                '~button-Inactive',
                '~button-Inactive'
            )
        };
    }

    async navigateToForms() {
        await this.clickElement(this.selectors.formsTab);
    }

    async fillInputField(text) {
        await this.setText(this.selectors.inputField, text);
    }

    async getInputResult() {
        return await this.getText(this.selectors.inputResult);
    }

    async toggleSwitch() {
        await this.clickElement(this.selectors.switch);
    }

    async getSwitchResult() {
        return await this.getText(this.selectors.switchResult);
    }

    async openDropdown() {
        await this.clickElement(this.selectors.dropdown);
    }

    async selectDropdownOption() {
        await this.openDropdown();
        await this.clickElement(this.selectors.dropdownOption1);
    }

    async clickActiveButton() {
        await this.clickElement(this.selectors.activeButton);
    }

    async isInactiveButtonDisplayed() {
        return await this.isElementDisplayed(this.selectors.inactiveButton);
    }
}

module.exports = new FormsPage();