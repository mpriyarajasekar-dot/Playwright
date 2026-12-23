import { expect, test } from "@playwright/test"

test("Naukri file upload", async ({ page }) => {

    //1. Launch the browser
    await page.goto("https://www.naukri.com/registration/createAccount");
    await expect(page).toHaveTitle("Register on Naukri.com: Apply to Millions of Jobs Online");
    await page.getByLabel("I'm experienced.   I have work experience (excluding internships)").click();
    await page.locator("//input[@type='file']").setInputFiles('Utils/Marathon_Testcase_Decathlon.pdf')
    let fileNameLocator = page.locator("//span[@class='file-name ellipsis']");
    const fileName=await fileNameLocator.innerText();
    await expect(fileNameLocator).toHaveText(fileName);
    await expect(fileNameLocator).toHaveScreenshot();
   // console.log(filename)
});
