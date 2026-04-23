import{test,expect,Locator} from "@playwright/test";

test("Verify Playwright locators",async ({page})=>{
    //1.page.getByAltText() to locate an element, usually image, by its text alternative.
//user this locator when your elements support alt text such as img and area elements.

  
  await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
  const logo: Locator=page.getByAltText("company-branding");
  await expect(logo).toBeVisible();
  


})


 


