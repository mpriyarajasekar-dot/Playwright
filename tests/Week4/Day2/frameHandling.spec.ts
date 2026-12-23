import { expect, test } from "@playwright/test"

test("Handling Frames", async ({ page }) => {
    await page.goto("https://leafground.com/frame.xhtml");
    //Interact with the Click Me button inside frame
    const clickMeFrame = page.frameLocator("//iframe[@src='default.xhtml']");
    await clickMeFrame.locator("//button[text()='Click Me']").first().click();
    //Assert the text changed after clicking the button
    await expect(clickMeFrame.locator("//button[@id='Click']")).toHaveText("Hurray! You Clicked Me.");
    //Get the total count of frames present in the page
    const totalNoOfFrames = page.frames().length;
    console.log("Total No of Frames: " + totalNoOfFrames);
    //Interact with the Click Me button present inside the nested frames
    const nestedFrame = page.frameLocator("//iframe[@src='page.xhtml']");
    const clickMeNestedFrame = nestedFrame.frameLocator("//iframe[@id='frame2']");
    await clickMeNestedFrame.locator("//button[text()='Click Me']").last().click();
    //Assert the text changed after clicking the button
    await expect(clickMeNestedFrame.locator("//button[@id='Click']")).toHaveText("Hurray! You Clicked Me.");
})