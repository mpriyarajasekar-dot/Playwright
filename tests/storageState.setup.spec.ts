//code for storageState

import {test} from "@playwright/test"

test('auth file to skip the login', async ({page}) => {

await page.goto('https://login.salesforce.com/')

 await page.getByRole("textbox",{name:"Email"}).fill("mpriya.rajasekar@gmail.com");
//await page.locator('#username').fill('mpriya.rajasekar@gmail.com')

//await page.locator('#Login').click()
await page.getByRole("checkbox",{name: "Remember Me"}).check();
await page.getByRole("button",{name: "Continue"}).click();

await page.getByLabel("Password for mpriya.rajasekar@gmail.com").fill("Welcome16!");
//await page.locator('#password').fill('Welcome16!')

//await page.locator('#Login').click()
await page.getByRole("button",{name: "Log In"}).click();

await page.waitForTimeout(30000);

await page.context().storageState({path:'Data/sflogin.json'})
    
})