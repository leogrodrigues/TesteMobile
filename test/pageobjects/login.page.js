import { $ } from '@wdio/globals'
import Page from './page.js';

const BasePage = require('./BasePage');

class LoginPage extends BasePage {
    constructor() {
        super();
        
        // Seletores Android e iOS
        this.selectors = {
            loginTab: this.getSelector(
                '//android.widget.TextView[@text="Login"]',
                '//XCUIElementTypeStaticText[@name="Login"]'
            ),
            signUpTab: this.getSelector(
                '//android.widget.TextView[@text="Sign up"]',
                '//XCUIElementTypeStaticText[@name="Sign up"]'
            ),
            emailInput: this.getSelector(
                '~input-email',
                '~input-email'
            ),
            passwordInput: this.getSelector(
                '~input-password',
                '~input-password'
            ),
            confirmPasswordInput: this.getSelector(
                '~input-repeat-password',
                '~input-repeat-password'
            ),
            loginButton: this.getSelector(
                '~button-LOGIN',
                '~button-LOGIN'
            ),
            signUpButton: this.getSelector(
                '~button-SIGN UP',
                '~button-SIGN UP'
            ),
            successModal: this.getSelector(
                '//android.widget.TextView[@resource-id="android:id/message"]',
                '//XCUIElementTypeAlert'
            ),
            okButton: this.getSelector(
                '//android.widget.Button[@text="OK"]',
                '//XCUIElementTypeButton[@name="OK"]'
            ),
            emailErrorMessage: this.getSelector(
                '//android.widget.TextView[@text="Please enter a valid email address"]',
                '//XCUIElementTypeStaticText[@name="Please enter a valid email address"]'
            ),
            passwordErrorMessage: this.getSelector(
                '//android.widget.TextView[@text="Please enter at least 8 characters"]',
                '//XCUIElementTypeStaticText[@name="Please enter at least 8 characters"]'
            )
        };
    }

    async navigateToLogin() {
        await this.clickElement(this.selectors.loginTab);
    }

    async navigateToSignUp() {
        await this.clickElement(this.selectors.signUpTab);
    }

    async fillEmail(email) {
        await this.setText(this.selectors.emailInput, email);
    }

    async fillPassword(password) {
        await this.setText(this.selectors.passwordInput, password);
    }

    async fillConfirmPassword(password) {
        await this.setText(this.selectors.confirmPasswordInput, password);
    }

    async clickLogin() {
        await this.clickElement(this.selectors.loginButton);
    }

    async clickSignUp() {
        await this.clickElement(this.selectors.signUpButton);
    }

    async isSuccessModalDisplayed() {
        return await this.isElementDisplayed(this.selectors.successModal);
    }

    async getSuccessMessage() {
        return await this.getText(this.selectors.successModal);
    }

    async closeModal() {
        await this.clickElement(this.selectors.okButton);
    }

    async isEmailErrorDisplayed() {
        return await this.isElementDisplayed(this.selectors.emailErrorMessage);
    }

    async isPasswordErrorDisplayed() {
        return await this.isElementDisplayed(this.selectors.passwordErrorMessage);
    }

    async performLogin(email, password) {
        await this.navigateToLogin();
        await this.fillEmail(email);
        await this.fillPassword(password);
        await this.clickLogin();
    }

    async performSignUp(email, password) {
        await this.navigateToSignUp();
        await this.fillEmail(email);
        await this.fillPassword(password);
        await this.fillConfirmPassword(password);
        await this.clickSignUp();
    }
}

module.exports = new LoginPage();