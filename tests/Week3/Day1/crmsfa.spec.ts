import { expect, test } from "@playwright/test"

test("Skip login for LeafTap app", async ({ page }) => {

    //1. Navigate to the URL: http://leaftaps.com/opentaps/control/main
    await page.goto("http://leaftaps.com/opentaps/control/main");
    //2. Ensure login screen is not displayed
    await expect(page.getByRole("textbox", { name: "Username" })).toBeHidden();
    //3. Click CRM/SFA link
    await page.getByRole("link", { name: "" }).first().click();

    // 4. Validate the CRM/SFA URL and page title
    await expect(page).toHaveURL(/.*\/crmsfa\/control\/main/);
    await expect(page).toHaveTitle(/My Home | opentaps CRM/i);

})