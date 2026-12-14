import { expect, test } from "@playwright/test"

test("Created Lead in SalesForce ",async ({page}) => {
    
    await page.goto("https://login.salesforce.com");
    //await page.getByTitle("Use a Different Login").click();
    await page.getByRole("textbox",{name:"Email"}).fill("mpriya.rajasekar@gmail.com");
    await page.getByRole("checkbox",{name: "Remember Me"}).check();
    await page.getByRole("button",{name: "Continue"}).click();
    await page.getByLabel("Password for mpriya.rajasekar@gmail.com").fill("Welcome16!");
    await page.getByRole("button",{name: "Log In"}).click();
    await page.waitForTimeout(60000);
    //2. Click on toggle menu button from the left corner
    await page.getByRole("button",{name: "App Launcher"}).click();
    //3. Click view All and click Sales from App Launcher
    await page.getByLabel("View All Applications").click();
    await page.waitForTimeout(5000);
    await page.locator("//input[@placeholder='Search apps or items...']").fill("Sales");
    await page.locator("//one-app-launcher-app-tile[3]/div/div[2]/div[1]/a/lightning-formatted-rich-text/span/p/mark").click();
    await page.waitForTimeout(12000);
    await page.locator("//a/span[text()='Leads List']").click();
    await page.waitForTimeout(3000);
    await page.locator("//span[text()='New Lead']").click();
    await page.getByLabel("salutation").click();
    await page.locator("//span[text()='Mrs.']").click();
    await page.waitForTimeout(3000);
    await page.getByPlaceholder("Last Name").fill("TestLastName");
    await page.getByRole("textbox",{name: "Company"}).fill("Test Company pvt ltd");
    await page.getByRole("button",{name: "Save"}).click();
    await page.waitForTimeout(3000);
    await expect(page.getByRole("heading",{name: "Mrs. TestLastName"})).toHaveText("Mrs. TestLastName");
    await page.waitForTimeout(3000);

})