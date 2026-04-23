import{test,expect,Locator} from "@playwright/test";
test("verify table",async ({page})=>{
   await page.goto("https://www.w3schools.com/html/html_tables.asp");
   
 /*const GermanyCell:Locator= page.locator("//td[text()='Germany']/self::td");
 await expect(GermanyCell).toHaveText("Germany");

 const parentRow:Locator=page.locator("//td[text()='Germany']/parent::tr");
//await expect(parentRow).toContainText("Maria Anders");
//await expect(parentRow).toContainText("Alfreds Futterkiste");

console.log(await parentRow.textContent());

const SecondRowCell:Locator=page.locator("//table[@id='customers']//tr[2]/child::td");
await expect(SecondRowCell).toHaveCount(3);
*/
const TableCell:Locator=page.locator("//td[text()='Germany']/ancestor::table");
await expect(TableCell).toHaveAttribute('id','customers');

const allTds:Locator=page.locator("//table[@id='customers']/descendant::td");
await expect(allTds).toHaveCount(18); 

const followingCell:Locator=page.locator("//td[text()='Germany']/following::td[1]");
await expect(followingCell).toHaveText("Centro comercial Moctezuma");

const rightsibling:Locator=page.locator("//td[text()='Maria Anders']/following-sibling::td");
await expect(rightsibling).toHaveCount(1);


});