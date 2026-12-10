"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const test_1 = require("@playwright/test");
(0, test_1.test)("Learn Assesrion", async ({ page }) => {
    /*
Part 1: Navigate to the page.Launch Playwright test.
Navigate to the page:
https://leafground.com/input.xhtml
*/
    await page.goto("https://leafground.com/input.xhtml");
    //Part 2: Validate a Disabled Textbox
    (0, test_1.expect)(page.getByPlaceholder("Disabled")).toBeDisabled;
    //Part 3: Validate an Enabled Textbox
    let usernameEnabled = page.getByRole("textbox", { name: "Username" });
    (0, test_1.expect)(usernameEnabled).toBeEditable;
    //Type your name into the textbox.
    usernameEnabled.fill("Manupriya");
    await page.waitForTimeout(3000);
    //Part 4: Soft Assertion Practice
    let emailNotDisabled = page.getByPlaceholder("Your email and tab");
    test_1.expect.soft(emailNotDisabled).toBeDisabled();
    console.log("Email Field textbox is not disabled actually");
    emailNotDisabled.fill("Test@gmail.com");
    await page.waitForTimeout(3000);
});
