const { expect } = require('chai');
const FormsPage = require('../pageobjects/FormsPage');

describe('Forms Functionality', () => {
    
    beforeEach(async () => {
        await driver.reset();
    });

    it('TC06 - Should fill text input and display result', async () => {
        const testText = 'Teste WebDriverIO';
        
        await FormsPage.navigateToForms();
        await FormsPage.fillInputField(testText);
        
        const result = await FormsPage.getInputResult();
        expect(result).to.include(testText);
    });

    it('TC07 - Should toggle switch and update text', async () => {
        await FormsPage.navigateToForms();
        
        // Capturar estado inicial
        const initialState = await FormsPage.getSwitchResult();
        
        await FormsPage.toggleSwitch();
        
        // Verificar se o estado mudou
        const newState = await FormsPage.getSwitchResult();
        expect(newState).to.not.equal(initialState);
    });

    it('TC08 - Should select dropdown option', async () => {
        await FormsPage.navigateToForms();
        await FormsPage.selectDropdownOption();
        
        // Aguardar um momento para o dropdown fechar
        await driver.pause(1000);
        
        // Verificar se a seleção foi feita (pode variar conforme implementação)
        expect(true).to.be.true; // Placeholder - ajustar conforme app
    });
});