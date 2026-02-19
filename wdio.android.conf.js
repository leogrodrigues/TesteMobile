const { config } = require('./wdio.conf.js');

config.services = [];

config.hostname = 'localhost';
config.port = 4723;
config.path = '/';

// Android specific configuration
config.capabilities = [{
    platformName: 'Android',
    'appium:platformVersion': '11.0',
    'appium:deviceName': 'Android Emulator',
    'appium:automationName': 'UiAutomator2',
    'appium:app': process.env.ANDROID_APK_PATH || './apps/native-demo-app-android.apk',
    'appium:appWaitActivity': 'com.wdiodemoapp.MainActivity',
    'appium:newCommandTimeout': 240,
    'appium:autoGrantPermissions': true,
    'appium:noReset': false,
    'appium:fullReset': true,
    'appium:unicodeKeyboard': true,
    'appium:resetKeyboard': true
}];

exports.config = config;