import{test,expect,Locator} from "@playwright/test";
import { text } from "stream/consumers";

test("Verify Input field",async ({page})=>{

   await page.goto("https://testautomationpractice.blogspot.com/");

    const textBox:Locator=page.locator("#name");
    await expect(textBox).toBeVisible();
    await expect(textBox).toBeEnabled();
    const maxlength:string | null=await textBox.getAttribute('maxlength');
    expect(maxlength).toBe('15');

    await textBox.fill("Karan kumar");

    //console.log("Input value of the first name",await textBox.textContent())//return empty

 const firstNameValue:string =await textBox.inputValue();
 console.log("Input value of the first name",firstNameValue)
 expect(firstNameValue).toBe("Karan kumar");
 await page.waitForTimeout(3000);
});

test.only("Verify radio buttons",async({page})=>{

   await page.goto("https://testautomationpractice.blogspot.com/");

   const maleRadio:Locator=page.locator("#male");
   expect(maleRadio).toBeVisible();
   expect(maleRadio).toBeEnabled();

  expect(await maleRadio.isChecked()).toBe(false);
await page.waitForTimeout(3000);


});