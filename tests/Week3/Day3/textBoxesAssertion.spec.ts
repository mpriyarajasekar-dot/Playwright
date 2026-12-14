//Write and execute a Playwright test that navigates to the Input page, validates disabled and enabled textboxes,
//practises a soft assertion, and enters new text into an enabled textbox.

import {expect, test} from "@playwright/test"

test("Input Fields & Assertions",async ({page}) => {

    //1.Launch the Playwright test and navigate to the following page:
    await page.goto("https://leafground.com/input.xhtml");
    //2.Locate the textbox with the placeholder Disabled. Assert that it is disabled using:
    await expect(page.getByPlaceholder("Disabled")).toBeDisabled();
    //3.Locate another textbox, for example the one with the placeholder Username. Assert that it is editable using:
    await expect(page.getByPlaceholder("Babu Manickam")).toBeEditable();
    await page.getByPlaceholder("Babu Manickam").fill("Manupriya");
    //4.Pick a textbox that is not disabled and use the following soft assertion:
    await  expect.soft(page.locator("//input[@value='Chennai']")).toBeDisabled();
    //5.Choose any enabled textbox. Clear its existing text using .fill(), then enter a new value:
    await page.getByPlaceholder("Your email and tab").clear();
    await page.getByPlaceholder("Your email and tab").fill("testExample.gmail.com");
})