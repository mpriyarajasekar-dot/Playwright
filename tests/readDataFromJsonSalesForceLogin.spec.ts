import { expect, test } from "@playwright/test"
import credentials from "../data/salesForceLogin.json"

for (let index = 0; index < credentials.length; index++) {
    
test(`Read data through JSON file for Login into Sales force app ${credentials[index].TC} `,async ({page}) => {
    
   // console.log(credentials);
    await page.goto("https://orgfarm-82129ce23f-dev-ed.develop.my.salesforce.com/");
   
    //await page.getByTitle("Use a Different Login").click();
    await page.locator('//input[@id="username"]').fill(credentials[index].username);
    await page.getByRole("button",{name: "Log In"}).click();
    await page.locator('//input[@id="password"]').fill(credentials[index].password);
    await page.getByRole("button",{name: "Log In"}).click();
    
})};