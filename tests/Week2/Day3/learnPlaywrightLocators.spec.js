"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const test_1 = require("@playwright/test");
(0, test_1.test)("Learn Playwright Locators ", async () => {
    let browser = await test_1.chromium.launch({ headless: false, channel: "chrome" });
    let context = await browser.newContext();
    let page = await context.newPage();
    await page.goto("https://parabank.parasoft.com/parabank/index.htm");
    await page.waitForTimeout(3000);
    //1. Click on "Forgot login info?" using getByRole() locator
    await page.getByRole('link', { name: 'Forgot login info?' }).click();
    await page.waitForTimeout(3000);
    //2. Click on the ParaBank logo using either getByAltText() or getByTitle() locator
    await page.getByAltText('ParaBank').click();
    await page.waitForTimeout(3000);
    //3. Click on "Locations" using getByText() locator
    await page.getByText('Locations', { exact: true }).first().click();
    await page.waitForTimeout(3000);
    //4. Click on the Search icon in the navigated page using getByRole() locator
    await page.getByRole('button').nth(5).click();
    await page.getByRole('button', { name: 'Search' }).click();
    await page.waitForTimeout(3000);
    //5. Click on the Search textbox using getByPlaceholder() locator
    await page.getByPlaceholder('Search Keywords').fill('Chennai');
    await page.waitForTimeout(3000);
});
