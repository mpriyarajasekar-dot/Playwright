import {expect, test} from '@playwright/test'

test("Add product to cart through Decathlon",async ({page}) => {
    
    await page.goto("https://www.decathlon.in/");
    await expect(page).toHaveTitle("Buy Sporting Goods, Sportswear and Equipments | Download App");
    await expect(page.getByLabel("Decathlon Home")).toBeVisible();
    await page.locator("//input[@type='search']").fill("shoes");
    //await page.getByRole("button",{name: "Shoes"}).click();
    
    await page.locator("//div/ul/li[1]").first().click();
    //await expect(page.getByRole("heading",{name: "Shoes"})).toBeVisible();

    await page.locator("//button/span[text()='Sport']").click();
    await page.getByRole("checkbox",{name: "Running 27"}).click();

    await page.getByRole("button",{name: "Gender"}).click();
    await page.getByRole("checkbox",{name: "Women 11"}).click();

    await page.getByRole("button",{name: "Size"}).click();
    await page.getByRole("checkbox",{name: "8 11"}).click();

  //  await page.getByRole("button",{name: "Size"}).click();
    await page.getByRole("button",{name: "Most relevant"}).click();
    await page.getByRole("option",{name: "Highest discount "}).click();

    await page.locator("//img[contains(@alt,'Kiprun Jogflow 190.1')]").click();
    await page.getByLabel("Select size 7").click();

    await page.getByRole("button",{name: "Add to cart"}).click();
    await expect(page.locator("//a/div/span")).toHaveText("1");


})