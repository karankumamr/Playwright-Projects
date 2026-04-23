import{test,expect,Locator} from "@playwright/test";
test("Verify demo in playwright", async ({page})=>{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
   const logo: Locator= page.locator("//img[@alt='company-branding']");
  await expect(logo).toBeVisible();


  

}


);