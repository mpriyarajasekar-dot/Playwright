import { expect,test } from "@playwright/test"
import credentials from "../../../data/leafTapLogin.json"
import testInputData from "../../../data/leafTapData.json"

test("Data Parameterization using JSON in LEAFTAP", async ({ page }) => {
    //1. Launch the browser
    await page.goto(credentials.BaseUrl);

    //2. Enter the username 
    // 3. Enter the password 
    // 4. Click Login
    await page.getByRole("textbox", { name: "Username" }).fill(credentials.UsernameLF);
    await page.getByRole("textbox", { name: "Password" }).fill(credentials.PasswordLF);
    await page.getByRole("button", { name: "Login" }).click();
    //5. Click CRM/SFA link
    await page.getByRole("link", { name: "" }).first().click();
    /*
    6. Click Leads link
    7. Click on Create Lead
    */
    await page.getByRole("link", { name: "Leads" }).click();
    await page.waitForTimeout(2000);
    await page.getByRole("link", { name: "Create Lead" }).click();
    await page.waitForLoadState("domcontentloaded")
    //8. Enter company name
    let companyName = page.locator("//input[@id='createLeadForm_companyName']");
    await companyName.fill(testInputData.CompanyName);
    //9. Enter first name
    await page.locator("//input[@id='createLeadForm_firstName']").fill(testInputData.FirstName);
    //10.Enter last name
    await page.locator("//input[@id='createLeadForm_lastName']").fill(testInputData.LastName);
    //8. Select Direct Mail from the Source dropdown using label
    await page.selectOption('select#createLeadForm_dataSourceId',testInputData.Source)
    //9. Select Demo Marketing Campaign from the Marketing Campaign dropdown using value
    //10. Get the count and print all the values in the Marketing Campaign dropdown
    const marketingCampaignValue= await page.locator("//select[@id='createLeadForm_dataSourceId']/option").allTextContents();
    console.log("Length of Marketing Campaign dropdown:   " +marketingCampaignValue.length);
    console.log("Print all the values from Marketing Campaign dropdown:   " +marketingCampaignValue);
    await page.selectOption('select#createLeadForm_marketingCampaignId', { value: testInputData.MarketingCampaign})
    //11. Select General Services from the Industry dropdown using index
    await page.selectOption('select#createLeadForm_industryEnumId', { index: Number(testInputData.Industry) });
    //await page.selectOption('select#createLeadForm_industryEnumId',testInputData.Industry)
    //12. Select INR from the Preferred Currency dropdown
    await page.selectOption('select#createLeadForm_currencyUomId',testInputData.PreferredCurrency)
    //13. Select India from the Country dropdown
    await page.selectOption('select#createLeadForm_generalCountryGeoId',testInputData.Country)
    //14. Select any state from the State dropdown
    await page.selectOption('select#createLeadForm_generalStateProvinceGeoId',testInputData.State_Province)
    //15. Get the count of all states and print the values in the console
    const stateValue= await page.locator("//select[@id='createLeadForm_generalStateProvinceGeoId']/option").allTextContents();
    console.log("Length of state Province dropdown:   " +stateValue.length);
    console.log("Print all the values from state Province dropdown:   " +stateValue);
    //16. Click Create Lead
    await page.locator("//input[@value='Create Lead']").click();
    await expect(page.getByText("View Lead")).toBeVisible();
    const createLeadValue=await page.locator("//span[@id='viewLead_companyName_sp']").innerText();
    await expect(page.locator("//span[@id='viewLead_companyName_sp']")).toContainText(createLeadValue);

})