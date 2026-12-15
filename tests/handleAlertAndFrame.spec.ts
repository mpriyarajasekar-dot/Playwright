import {test} from "@playwright/test"

test("Handle Alert and Frame in W3School Site", async ({page}) => {
    await page.goto("https://www.w3schools.com/js/tryit.asp?filename=tryjs_confirm");
    page.on('dialog',async(alerts)=>{
        await alerts.accept();
    })
    let frameTryIt=page.frameLocator(("#iframeResult"));
    await frameTryIt.getByRole("button",{name: "Try it"}).click();
    let confirmationText=await frameTryIt.locator("//p[@id='demo']").innerText();
    console.log(confirmationText);
})