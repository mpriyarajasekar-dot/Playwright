import { expect, test } from "@playwright/test"

test.use({
    storageState: "Data/sflogin.json"
})

test("Single File Upload in SalesForce ", async ({ page }) => {

    await page.goto("https://orgfarm-82129ce23f-dev-ed.develop.lightning.force.com/lightning/page/home");
    await expect(page.getByRole("button", { name: "App Launcher" })).toBeVisible();
    await page.waitForTimeout(5000);
    await page.getByRole("button", { name: "App Launcher" }).click();
    await page.locator("//button[text()='View All']").click();
    await page.waitForLoadState("domcontentloaded");
    //- Enter Accounts in App Launcher search box
    await page.locator("//input[@placeholder='Search apps or items...']").fill("Accounts");
    //Click Accounts
    await page.locator("//p/mark[text()='Accounts']").click();
    //Click New
    await page.locator('//div[@title="New"]').click();
    await page.waitForLoadState("domcontentloaded");
    //Enter Account Name
    await page.getByRole('textbox', { name: 'Account Name' }).fill("Test Account Name");
    //Select Warm from the Rating dropdown
    await page.getByRole('combobox', { name: 'Rating' }).click();
    await page.getByRole('option', { name: 'Warm' }).click();
    //Select Prospect from the Type dropdown
    await page.getByRole('combobox', { name: 'Type' }).click();
    await page.getByRole('option', { name: 'Prospect' }).click();
    //Select Banking from the Industry dropdown
    await page.getByRole('combobox', { name: 'Industry' }).click();
    await page.getByRole('option', { name: 'Banking' }).click();
    //Select Public from the Ownership dropdown
    await page.getByRole('combobox', { name: 'Ownership' }).click();
    await page.getByRole('option', { name: 'Public' }).click();
    //Click Save
    await page.getByRole('button', { name: 'Save', exact: true }).click();
    //Assert the Account created
    await expect(page.getByRole("heading", { name: "Test Account Name" })).toBeVisible();
    //Upload files
    let fileUploadPromise = page.waitForEvent('filechooser');
    await page.waitForLoadState("domcontentloaded");
    let fileUpload = await page.getByRole("button", { name: "Upload Files", exact: true }).click();
    let filepromise = await fileUploadPromise;
    filepromise.setFiles("Utils/Marathon_Testcase_Decathlon.pdf")
    await page.waitForTimeout(5000);
    //Click Done and assert the uploaded file
    await page.getByRole('button', { name: 'Done' }).click();
    await page.waitForTimeout(5000);
    await expect(page.getByRole('button', { name: /Marathon_Testcase_Decathlon/ })).toBeVisible();
    await expect(page.locator('//span[text()="1 file was added to the Account."]')).toBeVisible();
})