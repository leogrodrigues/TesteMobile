const { expect } = require('chai');
const LoginPage = require('../pageobjects/LoginPage');
const testData = require('../data/testData.json');

describe('Login Functionality', () => {
    
    beforeEach(async () => {
        await driver.reset();
    });

    it('TC01 - Should login successfully with valid credentials', async () => {
        const { validUser } = testData.users;
        
        await LoginPage.performLogin(validUser.email, validUser.password);
        
        expect(await LoginPage.isSuccessModalDisplayed()).to.be.true;
        
        const successMessage = await LoginPage.getSuccessMessage();
        expect(successMessage).to.include('You are logged in!');
        
        await LoginPage.closeModal();
    });

    it('TC02 - Should show error for invalid email format', async () => {
        const { invalidEmailUser } = testData.users;
        
        await LoginPage.navigateToLogin();
        await LoginPage.fillEmail(invalidEmailUser.email);
        await LoginPage.fillPassword(invalidEmailUser.password);
        await LoginPage.clickLogin();
        
        expect(await LoginPage.isEmailErrorDisplayed()).to.be.true;
    });

    it('TC03 - Should show error for short password', async () => {
        const { shortPasswordUser } = testData.users;
        
        await LoginPage.navigateToLogin();
        await LoginPage.fillEmail(shortPasswordUser.email);
        await LoginPage.fillPassword(shortPasswordUser.password);
        await LoginPage.clickLogin();
        
        expect(await LoginPage.isPasswordErrorDisplayed()).to.be.true;
    });

    it('TC04 - Should sign up successfully', async () => {
        const { newUser } = testData.users;
        
        await LoginPage.performSignUp(newUser.email, newUser.password);
        
        expect(await LoginPage.isSuccessModalDisplayed()).to.be.true;
        
        const successMessage = await LoginPage.getSuccessMessage();
        expect(successMessage).to.include('You successfully signed up!');
        
        await LoginPage.closeModal();
    });

    it('TC09 - Should show errors for empty fields', async () => {
        await LoginPage.navigateToLogin();
        await LoginPage.clickLogin();
        
        // Verificar se pelo menos uma mensagem de erro é exibida
        const emailError = await LoginPage.isEmailErrorDisplayed();
        const passwordError = await LoginPage.isPasswordErrorDisplayed();
        
        expect(emailError || passwordError).to.be.true;
    });
});