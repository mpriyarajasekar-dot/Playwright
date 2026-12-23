import {test} from "@playwright/test"

//1. Launch the URL: https://www.leafground.com/window.xhtml
test('learn sequential way of handling windows',async ({page,context}) => {
await page.goto('https://www.leafground.com/window.xhtml')
let childWindowPromise=context.waitForEvent('page');
await page.getByRole("button",{name: "Open"}).first().click();
let childPage=await childWindowPromise
await childPage.getByPlaceholder("E-mail Address").fill("mpriya.rajasekar@gmail.com");
await childPage.locator("//textarea[@id='message']").fill("Hi, Single Window Handling");
let childPageTitle=await childPage.title();
console.log("Child Page Title: " +childPageTitle);
let mainPageTitle=await page.title();
console.log("Main Page Title: " +mainPageTitle);
})