import {test,expect,Locator} from "@playwright/test";


test("Verify Dropdown",async ({page})=>{

 await page.goto("https://testautomationpractice.blogspot.com/");



 await page.setViewportSize({ width: 1920, height: 2000 });
const dropdownvalue:Locator= page.locator('#country');
await dropdownvalue.scrollIntoViewIfNeeded();
await dropdownvalue.selectOption('India');//Visible Text
await page.waitForTimeout(3000);
await dropdownvalue.selectOption({value:'uk'});
await page.waitForTimeout(5000);

await dropdownvalue.selectOption({label:'Japan'});
await page.waitForTimeout(5000);
//await dropdownvalue.selectOption({value:'india'});
//await dropdownvalue.selectOption({label:'Japan'});
/*await dropdownvalue.selectOption({index:3});
await page.waitForTimeout(3000);

const dropDownOptions:Locator=page.locator('#country>option');
await expect(dropDownOptions).toHaveCount(10);

//check an option present  in the dropdown
const optionText:string[]=(await dropDownOptions.allTextContents()).map(text=>text.trim());
expect(optionText).toContain('India');
//console.log(optionText);

for(const option of optionText){
    console.log(option);
}*/
});