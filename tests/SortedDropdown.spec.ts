import{test,expect,Locator} from "@playwright/test";

test("Verify sorted dropdown",async ({page})=>{

  await  page.goto("https://testautomationpractice.blogspot.com/");
  //const sortOption:Locator=page.locator('#animals>option');
 // const sortOption:Locator=page.locator('#colors>option');
 const sortOption:Locator=page.locator('#country>option');
 const OptionText:string[]= (await sortOption.allTextContents()).map(text=>text.trim());
const originalList:string[]=OptionText;
const sortedList:string[]=OptionText.sort();

console.log("Original list",originalList);
console.log("Sorted list",sortedList);
});