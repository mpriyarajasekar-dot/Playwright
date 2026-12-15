import {expect, test} from "@playwright/test"

const authFile="Playwright/.auth/user.json"
test("Authentication setup for LeafTap app", async ({page}) => {

    //1. Navigate to the URL: http://leaftaps.com/opentaps/control/main
   await page.goto("http://leaftaps.com/opentaps/control/main");

   /*
   2. Enter the username as demoCSR2
   3. Enter the password as crmsfa
   4. Click the Login button
   */
    await page.getByRole("textbox",{name: "Username"}).fill("demoCSR2");
    await page.getByRole("textbox",{name: "Password"}).fill("crmsfa");
    await page.getByRole("button", {name: "Login"}).click();
    await expect(page.locator("//img[@src='/opentaps_images/integratingweb/crm.png']")).toBeVisible();
    await page.context().storageState({path:authFile});

})