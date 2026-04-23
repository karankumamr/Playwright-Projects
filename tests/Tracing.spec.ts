import {test,expect} from "@playwright/test";

test("tracing test",async({page,context})=>{      
   context.tracing.start({ screenshots: true, snapshots: true });
    await page.goto("https://www.demoblaze.com/");
    await page.getByRole('link', { name: 'Log in' }).click();
    await page.locator('#loginusername').click();
    await page.locator('#loginusername').fill('pavanol');

    context.tracing.stop({ path: 'trace.zip' });
 })