const { config } = require('./wdio.conf.js');

// BrowserStack Configuration
config.user = process.env.BROWSERSTACK_USERNAME;
config.key = process.env.BROWSERSTACK_ACCESS_KEY;

config.capabilities = [{
    // Android BrowserStack
    'bstack:options': {
        deviceName: 'Samsung Galaxy S22',
        osVersion: '12.0',
        projectName: 'Native Demo App Automation',
        buildName: 'Android Build',
        sessionName: 'Android Test Session',
        debug: true,
        networkLogs: true
    },
    platformName: 'Android',
    'appium:app': 'bs://your-uploaded-app-id',
    'appium:automationName': 'UiAutomator2'
}];

config.services = [
    ['browserstack', {
        browserstackLocal: true
    }]
];

exports.config = config;