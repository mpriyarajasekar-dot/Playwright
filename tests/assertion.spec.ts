import {test,expect} from "@playwright/test";

test("Learn Assesrion",async ({page}) => {

    /*
Part 1: Navigate to the page.Launch Playwright test.
Navigate to the page:
https://leafground.com/input.xhtml
*/

await page.goto("https://leafground.com/input.xhtml");

//Part 2: Validate a Disabled Textbox
expect(page.getByPlaceholder("Disabled")).toBeDisabled

//Part 3: Validate an Enabled Textbox
let usernameEnabled = page.getByRole("textbox",{name:"Username"});
//await expect(usernameEnabled).toBeDisabled();
await expect(usernameEnabled).toBeDisabled();
//Type your name into the textbox.
usernameEnabled.fill("Manupriya")
await page.waitForTimeout(3000);

//Part 4: Soft Assertion Practice
let emailNotDisabled = page.getByPlaceholder("Your email and tab");
//expect.soft(emailNotDisabled).toBeDisabled();
await expect(emailNotDisabled).toBeDisabled();
console.log("Email Field textbox is not disabled actually");
emailNotDisabled.fill("Test@gmail.com")
await page.waitForTimeout(3000);



}) 