import {expect, test} from '@playwright/test';

test ("Book Cinema ticket through PVR app", async ({page}) => {

    await page.goto("https://www.pvrcinemas.com/");
    await expect(page).toHaveTitle("PVR Cinemas");
    await page.locator("//span[text()='Cinema']").click();
    await page.locator("//span[text()='Select Cinema']").click();
    await page.waitForTimeout(2000);
    await page.getByText("INOX M5 Ecity Bengaluru").click();
    await page.locator("//li/span[contains(text(),'Tomorrow')]").click();
    await page.locator("//li/span[text()='MR BHAARATH']").click();    
    await page.locator("//li/span/span[contains(text(),'03:50 PM')]").click();
    await page.getByRole("button",{name: "Submit"}).click();
    await page.waitForTimeout(2000);
    await page.getByRole("button",{name: "Accept"}).click();    
   await page.locator("//tr[3]/td[15]").click();
   await page.locator("//tr[3]/td[16]").click();
   await page.waitForTimeout(2000);
   await page.getByRole("button",{name: "Proceed"}).click();
   await page.locator("//span[text()='Skip & Proceed']").click();
   await expect(page.getByRole("heading",{name: "Grand Total"})).toBeVisible();
   await expect(page.locator("//span[contains(text(),'703.84')]")).toBeVisible();
   
})

