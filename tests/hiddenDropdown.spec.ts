import{test,expect,Locator} from "@playwright/test";

test("verify hidden dropdown ",async({page})=>{
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
//Login steps
await page.locator("input[name='username']").clear();
await page.waitForTimeout(3000);

await page.locator("input[name='username']").fill("Admin");
await page.waitForTimeout(3000);
});