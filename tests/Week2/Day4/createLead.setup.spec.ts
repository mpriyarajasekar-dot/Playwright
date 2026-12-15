import { expect, test } from "@playwright/test"

const authPath='Playwright/Data/sflogin.json'
test("Created Lead in SalesForce ",async ({page}) => {
    
    await page.goto("https://login.salesforce.com");
    //await page.getByTitle("Use a Different Login").click();
    await page.getByRole("textbox",{name:"Email"}).fill("mpriya.rajasekar@gmail.com");
    await page.getByRole("checkbox",{name: "Remember Me"}).check();
    await page.getByRole("button",{name: "Continue"}).click();
    await page.getByLabel("Password for mpriya.rajasekar@gmail.com").fill("Welcome16!");
    await page.getByRole("button",{name: "Log In"}).click();
    await page.waitForTimeout(60000);
    await expect(page.getByRole("button",{name: "App Launcher"})).toBeVisible();
    await page.context().storageState({path:authPath});
})