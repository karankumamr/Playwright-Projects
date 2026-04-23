import{test,expect,Locator} from "@playwright/test";

test("text input Actions",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
   const textBox:Locator= page.locator('#name');

   await expect(textBox).toBeVisible();
   await expect(textBox).toBeEnabled();

   const maxlengthvalue:string|null=await textBox.getAttribute("maxlength");

   expect(maxlengthvalue).toBe('15');
   await textBox.fill("karan kumar");
  await page.waitForTimeout(4000);
 //console.log("text content of first name", await textBox.textContent());//returns empty
 const enteredvalue:string=await textBox.inputValue()
 console.log("Input value of first name",enteredvalue);
 expect(enteredvalue).toBe("karan kumar");

});