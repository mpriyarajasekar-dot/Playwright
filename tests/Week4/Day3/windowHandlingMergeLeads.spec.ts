import { expect, test } from "@playwright/test"

test("Window Handling - Merge Lead in Leaftaps", async ({ page, context }) => {

    //1. Launch the browser
    await page.goto("http://leaftaps.com/opentaps/control/main");

    //2. Enter the username 
    // 3. Enter the password 
    // 4. Click Login
    await page.getByRole("textbox", { name: "Username" }).fill("demosalesmanager");
    await page.getByRole("textbox", { name: "Password" }).fill("crmsfa");
    await page.getByRole("button", { name: "Login" }).click();
    //5. Click CRM/SFA link
    await page.getByRole("link", { name: "" }).first().click();
    /*6. Click Leads link
    7. Click on Merge Lead */
    await page.getByRole("link", { name: "Leads" }).click();
    await page.waitForTimeout(2000);
    await page.getByRole("link", { name: "Merge Lead" }).click();
    await page.waitForTimeout(2000);
    let fromChildWindowPromise = context.waitForEvent('page');
    //8.Click From Lead widget
    await page.locator("//img[@src='/images/fieldlookup.gif']").first().click();
    let childFromPage = await fromChildWindowPromise
    //9.Select the first resulting lead id
    await childFromPage.locator("//table[@class='x-grid3-row-table']/tbody/tr[1]/td/div/a").first().click();
    childFromPage.close();
    // await page.waitForTimeout(5000);
    let toChildWindowPromise = context.waitForEvent('page');
    //10. Click To Lead widget
    await page.locator("//img[@src='/images/fieldlookup.gif']").nth(1).click();
    let childToPage = await toChildWindowPromise
    //11.Select the second resulting lead id
    await childToPage.locator("//a[text()='10120']").click();
    //await page.waitForTimeout(5000);
    page.on('dialog', async dialog => {
        //12.Get the message and type of the alert
        console.log("Dialog Type: " + dialog.type() + " , Dialog Message: " + dialog.message())
        //13.Accept the alert
        dialog.accept();
    })
    //14.Click Merge button
    await page.locator("//a[text()='Merge']").click();
    await page.waitForTimeout(5000)
    //15.Assert the title of the page
    await expect(page).toHaveTitle("View Lead | opentaps CRM");

})