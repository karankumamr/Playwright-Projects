import{test,expect,Locator} from "@playwright/test";
test("checkboxActions",async({page})=>{
     await page.goto("https://testautomationpractice.blogspot.com/");
     //1.Select specific checkbox using getByLabel and assert
    const  sundaycheckbox:Locator=page.getByLabel('Sunday');
    await sundaycheckbox.click();
   await expect(sundaycheckbox).toBeChecked();


//2.select all checkboxes and assert each is checked
const days:string[]=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const checkboxes:Locator[]=days.map(index=>page.getByLabel(index));
expect(checkboxes.length).toBe(7);

//3.Select all checkboxes and assert
for(const checkbox of checkboxes)
{
await checkbox.check();
expect(checkbox).toBeChecked();
}

//4.uncheck last 3 checkboxes and assert

for(const checkbox of checkboxes.slice(-3)){
await checkbox.uncheck();
await expect(checkbox).not.toBeChecked();
}

//5.Toggle checkboxes :if checked uncheck and if uncheck check and assert
for(const checkbox of checkboxes){

    if(await checkbox.isChecked()){
await checkbox.uncheck();
await expect(checkbox).not.toBeChecked();
    }
    else{

await checkbox.check();
await expect(checkbox).toBeChecked();
    }
}
await page.waitForTimeout(3000);
});