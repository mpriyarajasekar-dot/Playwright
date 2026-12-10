"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const test_1 = require("@playwright/test");
(0, test_1.test)('learn iterate through dropdown', async ({ page }) => {
    await page.goto('https://leaftaps.com/opentaps/control/main');
    //using ID(#)
    await page.locator('#username').fill('democsr');
    await page.locator('#password').fill('crmsfa');
    //await page.locator('text=CRM/SFA').click();
});
