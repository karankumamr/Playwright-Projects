import{test,expect,Locator} from "@playwright/test";

test("Verify dynamic locators",async ({page}) =>{

    page.goto("https://testautomationpractice.blogspot.com/");
    for(let i=1;i<=5;i++){
 let button:Locator=page.locator("//button[@name='start' or @name='stop']");
 await button.click();
 await page.waitForTimeout(3000);
    }

  

});

