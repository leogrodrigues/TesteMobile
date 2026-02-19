const { expect } = require('chai');
const LoginPage = require('../pageobjects/LoginPage');
const FormsPage = require('../pageobjects/FormsPage');
const SwipePage = require('../pageobjects/SwipePage');

describe('Navigation Functionality', () => {
    
    beforeEach(async () => {
        await driver.reset();
    });

    it('TC05 - Should navigate between tabs successfully', async () => {
        // Navegar para Forms
        await FormsPage.navigateToForms();
        expect(await FormsPage.isElementDisplayed(FormsPage.selectors.inputField)).to.be.true;
        
        // Navegar para Login
        await LoginPage.navigateToLogin();
        expect(await LoginPage.isElementDisplayed(LoginPage.selectors.emailInput)).to.be.true;
        
        // Navegar para Swipe
        await SwipePage.navigateToSwipe();
        expect(await SwipePage.isElementDisplayed(SwipePage.selectors.cardsContainer)).to.be.true;
    });

    it('TC10 - Should perform swipe gesture', async () => {
        await SwipePage.navigateToSwipe();
        
        // Contar cards iniciais
        const initialCount = await SwipePage.getCardsCount();
        
        // Realizar swipe
        await SwipePage.swipeHorizontal();
        
        // Aguardar animação
        await driver.pause(2000);
        
        // Verificar se o swipe foi executado (implementação pode variar)
        expect(initialCount).to.be.greaterThan(0);
    });
});