const BasePage = require('./BasePage');

class SwipePage extends BasePage {
    constructor() {
        super();
        
        this.selectors = {
            swipeTab: this.getSelector(
                '//android.widget.TextView[@text="Swipe"]',
                '//XCUIElementTypeStaticText[@name="Swipe"]'
            ),
            cardsContainer: this.getSelector(
                '~Swipe-screen',
                '~Swipe-screen'
            ),
            card: this.getSelector(
                '~card',
                '~card'
            )
        };
    }

    async navigateToSwipe() {
        await this.clickElement(this.selectors.swipeTab);
    }

    async swipeHorizontal() {
        const container = await this.waitForElement(this.selectors.cardsContainer);
        const { x, y, width, height } = await container.getRect();
        
        // Swipe da direita para esquerda
        await driver.touchAction([
            { action: 'press', x: x + width * 0.8, y: y + height / 2 },
            { action: 'wait', ms: 1000 },
            { action: 'moveTo', x: x + width * 0.2, y: y + height / 2 },
            { action: 'release' }
        ]);
    }

    async getCardsCount() {
        const cards = await $$(this.selectors.card);
        return cards.length;
    }
}

module.exports = new SwipePage();