//Handle Dropdown Selections on the Telerik Contact Page.

import {expect, test} from "@playwright/test";

test("Handle Dropdown Selections on the Telerik Contact Page",async ({page}) => {
    
    await page.goto("https://www.telerik.com/contact");
   // 3. Select the first dropdown option, General Inquiries, using Value.
    await page.selectOption('select#Dropdown-1','General Inquiries');
    //4. Select the second dropdown option, DevCraft, using Label.
    await page.selectOption('select#Dropdown-2',{label: 'DevCraft'});
    //5. Select the third dropdown option, Afghanistan, using Index.
    await page.selectOption('select#Country-1',{index: 2});
    //6. Verify that all three dropdowns display the expected selections.
    await expect(page.locator("select#Dropdown-1")).toHaveValue("General Inquiries");   
    await expect(page.locator("select#Dropdown-2")).toHaveValue("DevCraft");    
    await expect(page.locator("select#Country-1")).toHaveValue("Afghanistan");  
})

