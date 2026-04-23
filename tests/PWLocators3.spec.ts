import{test,expect,Locator} from "@playwright/test";
test("Verify Page Form",async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
   
    
    
/* await page.locator('#name').fill('karan');
await page.locator('#email').fill('karan@gmail.com');
await page.locator('#phone').fill('7899877777');
*/
await page.getByPlaceholder("Enter Name").fill("karan");
}


);
