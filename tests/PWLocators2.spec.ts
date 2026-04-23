import{test,expect,Locator} from "@playwright/test";

test("Verify Playwright locators",async ({page})=>{
   //2.getbyText

   await page.goto("https://testautomationpractice.blogspot.com/");

  // const text:Locator = page.getByText("Automation Testing Practice");
  // await expect(text).toBeVisible() //or
   await expect( page.getByText("Automation Testing Practice")).toBeVisible();
   await expect(page.getByText("Automation Testing")).toBeVisible();//substring provided

   await expect(page.getByText(/Automation\s+Testing\s+practice/i)).toBeVisible();


})


 


