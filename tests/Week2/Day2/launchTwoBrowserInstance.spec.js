"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//1. Load Red Bus in an Edge browser instance and verify the page title and URL.
/*
1. Use Playwright to launch Edge and Webkit.
2. Create two separate browser instances.
3. Use the following URLs: o Red Bus:
        https://www.redbus.in o Flipkart:
        https://www.flipkart.com
*/
const test_1 = require("@playwright/test");
(0, test_1.test)('Load Red Bus in an Edge browser', async () => {
    const edgeBrowser = await test_1.chromium.launch({ headless: false, channel: "msedge" }); // browser instance
    const edgeContext = await edgeBrowser.newContext(); //new incognito context
    const edgePage = await edgeContext.newPage(); //new page in context
    await edgePage.goto('https://www.redbus.in');
    console.log('The page title is : ' + edgePage.title());
    console.log('The URL is: ' + edgePage.url());
    await edgePage.waitForTimeout(2000);
});
//2. Load Flipkart in a Webkit browser instance and verify the page title and URL.
(0, test_1.test)('Load Flipkart in a Webkit browser', async () => {
    const webkitBrowser = await test_1.webkit.launch({ headless: false, channel: "Webkit" }); // creat browser instance
    const webkitContext = await webkitBrowser.newContext(); //new context created incognito
    const webkitPage = await webkitContext.newPage(); // new page created in firefox Context
    await webkitPage.goto('https://www.flipkart.com');
    console.log('This is the page title:' + webkitPage.title());
    console.log('This is the page url: ' + webkitPage.url());
    await webkitPage.waitForTimeout(2000);
});
