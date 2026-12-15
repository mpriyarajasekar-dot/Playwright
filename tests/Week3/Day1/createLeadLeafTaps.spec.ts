import {expect, test} from "@playwright/test"

test("Create a Lead in Leaftaps", async ({page}) => {

    //1. Navigate to the URL: http://leaftaps.com/opentaps/control/main
   await page.goto("http://leaftaps.com/opentaps/control/main");

   /*
   2. Enter the username as Demosalesmanager
   3. Enter the password as crmsfa
   4. Click the Login button
   */
    await page.getByRole("textbox",{name: "Username"}).fill("Demosalesmanager");
    await page.getByRole("textbox",{name: "Password"}).fill("crmsfa");
    await page.getByRole("button", {name: "Login"}).click();
     await page.waitForTimeout(5000);
    //5. Click CRM/SFA link
    await page.getByRole("link",{name: ""}).first().click();
     await page.waitForTimeout(5000);
    /*
    6. Click Leads link
    7. Click on Create Lead
    */
    
    await page.getByRole("link",{name: "Leads"}).click();
    await page.waitForTimeout(2000);
    await page.getByRole("link",{name: "Create Lead"}).click();
    await page.waitForTimeout(2000);
    //8. Enter company name
    let companyName = page.locator("//input[@id='createLeadForm_companyName']");
    await companyName.fill("CompanyName Pvt Ltd");
    //9. Enter first name
    await page.locator("//input[@id='createLeadForm_firstName']").fill("TestFirstName");
    //10.Enter last name
    await page.locator("//input[@id='createLeadForm_lastName']").fill("TestLastName");
    
    //11. Fill the Salutation
    await page.locator('input[id="createLeadForm_personalTitle"]:visible').fill("TestSalutation");

    //12. Fill the Title
    await page.locator('input[id="createLeadForm_generalProfTitle"]:visible').fill("TestTitle");

    //13. Fill the Annual Revenue
    await page.locator('input[id="createLeadForm_annualRevenue"]:visible').fill("10");

    //14. Fill the Department
    await page.locator('input[id="createLeadForm_departmentName"]:visible').fill("TestDepartment");

    //15. Fill the Phone Number
    await page.locator('input[id="createLeadForm_primaryPhoneNumber"]:visible').fill("565464565");
    
    //11.Click on Create Lead button
    await page.locator("//input[@value='Create Lead']").click();
    await page.waitForTimeout(5000);

    await expect(page.getByText("View Lead")).toBeVisible();
    
       //check company name is updated
    let afterCompanyNameUpdated = page.locator("//span[@id='viewLead_companyName_sp']");
    await expect(afterCompanyNameUpdated).toContainText("CompanyName Pvt Ltd");


})