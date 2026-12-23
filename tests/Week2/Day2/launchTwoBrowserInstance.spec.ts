
//1. Load Red Bus in an Edge browser instance and verify the page title and URL.
/*
1. Use Playwright to launch Edge and Webkit.
2. Create two separate browser instances.
3. Use the following URLs: o Red Bus: 
        https://www.redbus.in o Flipkart:
        https://www.flipkart.com
*/
import{test,chromium,webkit, expect } from '@playwright/test'

test('Load Red Bus in an Edge browser',async()=>{
 
    const edgeBrowser= await chromium.launch({headless:false, channel:"msedge"}) // browser instance
    const edgeContext = await edgeBrowser.newContext() //new incognito context
    const edgePage= await edgeContext.newPage() //new page in context
    await edgePage.goto('https://www.redbus.in')
    console.log('The page title is : '+ await edgePage.title())
    console.log('The URL is: '+ edgePage.url())
    await expect(edgePage).toHaveTitle("Bus Booking Online and Train Tickets at Lowest Price - redBus");
    await expect(edgePage).toHaveURL("https://www.redbus.in");
})

//2. Load Flipkart in a Webkit browser instance and verify the page title and URL.
test('Load Flipkart in a Webkit browser',async()=>{
    const webkitBrowser= await webkit.launch({headless:false,channel: "webkit"}); // creat browser instance
    const webkitContext= await webkitBrowser.newContext()//new context created incognito
    const webkitPage= await webkitContext.newPage()// new page created in firefox Context
    await webkitPage.goto('https://www.flipkart.com')
    console.log('This is the page title:'+ await webkitPage.title())
    console.log('This is the page url: '+ webkitPage.url())
    await expect(webkitPage).toHaveTitle("flipkart");
    await expect(webkitPage).toHaveURL("https://www.flipkart.com");
})