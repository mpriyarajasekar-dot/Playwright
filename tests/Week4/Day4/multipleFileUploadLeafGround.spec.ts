import { expect, test } from "@playwright/test"
import path from "node:path";
//Use the page fixture.
test("Multiple File Upload in Leaf Ground App", async ({ page }) => {
    //- Load the URL: https://www.leafground.com/file.xhtml
    await page.goto("https://www.leafground.com/file.xhtml");
    /*  Navigate to the Advanced Upload section.
      Upload two image files using the setInputFiles() method.
 - Pass the files as an array. */
    let chooseButton = await page.locator("//input[@type='file' and @multiple='multiple']")
        .setInputFiles([path.join("Utils/Butterfly.png"),
        path.join("Utils/Sunflower.png")
        ]);
   
    await page.locator("//span[text()='Upload']").click();
    //- Verify that both files are selected/uploaded successfully.
    await expect(page.getByText("Successful", { exact: true })).toBeVisible();
    await expect(page.locator('p')).toContainText("is uploaded.")
})