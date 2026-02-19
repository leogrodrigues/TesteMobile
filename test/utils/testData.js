const fs = require('fs');
const csv = require('csv-parser');

class TestDataManager {
    constructor() {
        this.data = {};
    }

    loadJsonData(filePath) {
        try {
            const rawData = fs.readFileSync(filePath, 'utf8');
            return JSON.parse(rawData);
        } catch (error) {
            console.error(`Erro ao carregar dados JSON: ${error.message}`);
            return {};
        }
    }

    async loadCsvData(filePath) {
        return new Promise((resolve, reject) => {
            const results = [];
            fs.createReadStream(filePath)
                .pipe(csv())
                .on('data', (data) => results.push(data))
                .on('end', () => resolve(results))
                .on('error', reject);
        });
    }

    generateRandomEmail() {
        const timestamp = Date.now();
        return `test${timestamp}@webdriver.io`;
    }

    generateRandomPassword(length = 8) {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        let result = '';
        for (let i = 0; i < length; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return result;
    }
}

module.exports = new TestDataManager();