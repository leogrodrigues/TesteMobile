const allure = require('@wdio/allure-reporter').default;

beforeEach(async function() {
    allure.addEnvironment('Platform', driver.capabilities.platformName);
    allure.addEnvironment('Platform Version', driver.capabilities.platformVersion);
    allure.addEnvironment('Device', driver.capabilities.deviceName);
    
    console.log(`Iniciando teste: ${this.currentTest.title}`);
});

afterEach(async function() {
    if (this.currentTest.state === 'failed') {
        const screenshot = await driver.takeScreenshot();
        allure.addAttachment('Screenshot', Buffer.from(screenshot, 'base64'), 'image/png');
    }
    
    console.log(`Teste finalizado: ${this.currentTest.title} - ${this.currentTest.state}`);
});