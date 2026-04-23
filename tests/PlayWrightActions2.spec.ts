import {test,expect,Locator} from "@playwright/test";
import { execPath } from "process";

test("Radio buttons Actions",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    const maleRadio:Locator=page.locator('#male');

   await expect(maleRadio).toBeVisible();
   await expect(maleRadio).toBeEnabled();
await maleRadio.check();
  // expect(await maleRadio.isChecked()).toBe(true);
expect(maleRadio).toBeChecked();

});

test.only("check box actions",async({page})=>{

   await page.goto("https://testautomationpractice.blogspot.com/");
   const sundaycheckbox= page.getByLabel('Sunday');
   await sundaycheckbox.check();
   await expect(sundaycheckbox).toBeChecked();

   //Select all checkboxes and assert each is checked
   const days:string[]=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
   const checkboxes:Locator[]=days.map(index=>page.getByLabel(index));
   expect(checkboxes.length).toBe(7);

/*  for(const checkbox of checkboxes )
   {
    await checkbox.check();
    await expect(checkbox).toBeChecked();
   }
await page.waitForTimeout(3000);

//uncheck last 3 checkboxes and assert
for(const checkbox of checkboxes.slice(-3))
{
   await checkbox.uncheck();
   await expect(checkbox).not.toBeChecked();
}
await page.waitForTimeout(3000);
//5.Toggle checkboxes :If checked ,uncheck;if unchecked ,check.Assert state flipped
for(const checkbox of checkboxes)
{

   if(await checkbox.isChecked())
   {
     //uncheck the boxe if checked
   await checkbox.uncheck();
   await expect(checkbox).not.toBeChecked();

   }else{
     //f not checked check the box
   await checkbox.check();
   await expect(checkbox).toBeChecked();

   }

}

//6.Randomly select check boxes-select cheekboxes by index (1,3,6) and assert
const indexes:number[]=[1,3,6];
for(const i of indexes)
{
   await checkboxes[i].check();
   await expect(checkboxes[i]).toBeChecked();
}

await page.waitForTimeout(3000);*/

const weekname:string="Friday";
for(const label of days){
    if(label.toLowerCase()===weekname.toLowerCase()){

    
   const checkbox= page.getByLabel(label);
   await checkbox.check();
   await expect(checkbox).toBeChecked();
    }
}
await page.waitForTimeout(3000);
});