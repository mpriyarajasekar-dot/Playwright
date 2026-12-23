/// <reference types="node" />
import { expect, test } from "@playwright/test"
import  dotenv  from "dotenv";
let fileName=process.env.environmentFileName ||"qa"
dotenv.config({path:`data/${fileName}.env`})
   
test(`Read data through Environment file for Login into Sales force app`,async ({page}) => {
    
   // console.log(credentials);
    await page.goto(process.env.BaseUrl as string);
   
    //await page.getByTitle("Use a Different Login").click();
    await page.locator('//input[@id="username"]').fill(process.env.SFUsername as string);
    await page.getByRole("button",{name: "Log In"}).click();
    await page.locator('//input[@id="password"]').fill(process.env.SFPassword as string);
    await page.getByRole("button",{name: "Log In"}).click();
    
});