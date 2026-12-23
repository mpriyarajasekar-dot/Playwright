import { expect, test } from "@playwright/test"

test("Edit Lead in Leaftaps", async ({ page }) => {

    //1. Launch the browser
    await page.goto("http://leaftaps.com/opentaps/control/main");

    //2. Enter the username 
    // 3. Enter the password 
    // 4. Click Login
    await page.getByRole("textbox", { name: "Username" }).fill("democsr2");
    await page.getByRole("textbox", { name: "Password" }).fill("crmsfa");
    await page.getByRole("button", { name: "Login" }).click();
    await page.waitForTimeout(5000);
    //5. Click CRM/SFA link
    await page.getByRole("link", { name: "" }).first().click();
    await page.waitForTimeout(5000);
    /*
    6. Click Leads link
    7. Click on Create Lead
    */

    await page.getByRole("link", { name: "Leads" }).click();
    await page.waitForTimeout(2000);
    await page.getByRole("link", { name: "Create Lead" }).click();
    await page.waitForTimeout(2000);
    //8. Enter company name
    let companyName = page.locator("//input[@id='createLeadForm_companyName']");
    await companyName.fill("CompanyName Pvt Ltd");
    //9. Enter first name
    await page.locator("//input[@id='createLeadForm_firstName']").fill("TestFirstName");
    //10.Enter last name
    await page.locator("//input[@id='createLeadForm_lastName']").fill("TestLastName");
    //11.Click on Create Lead button
    await page.locator("//input[@value='Create Lead']").click();
    await page.waitForTimeout(5000);

    await expect(page.getByText("View Lead")).toBeVisible();
    //12.Click Edit
    await page.getByRole("link", { name: "Edit" }).click();
    await page.waitForTimeout(5000);

    await expect(page.getByText("Edit Lead")).toBeVisible();
    //13.Change the company name
    let updateCompanyName = page.locator("//input[@id='updateLeadForm_companyName']");
    await updateCompanyName.fill("Updated-CompanyName Pvt Ltd");
    await page.waitForTimeout(5000);

    //14.Click Update
    await page.getByRole("button", { name: "Update" }).click();
    await page.waitForTimeout(5000);

    //check company name is updated
    let afterCompanyNameUpdated = page.locator("//span[@id='viewLead_companyName_sp']");
    await expect(afterCompanyNameUpdated).toContainText("Updated-CompanyName Pvt Ltd");


})