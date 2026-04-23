import{test,expect,Locator} from "@playwright/test";

test("static web tables",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    const table:Locator= page.locator("table[name='BookTable']>tbody");

   await expect(table).toBeVisible();

 const rows:Locator= table.locator("tr");//chaining of locator ==>table[name='BookTable']>tbody>tr
expect(rows).toHaveCount(7);//approach 1

const rowCount:number=await rows.count();
console.log("number of rows in a table",rowCount);

expect(rowCount).toBe(7);//APPROACH 2

//2 count number of headers /coloumns
const coloumns:Locator=rows.locator("th");
await expect(coloumns).toHaveCount(4);

const coloumncount:number=await coloumns.count();
console.log("number of coloumns in a table",coloumncount);

expect(coloumncount).toBe(4);
//3 Read all data from 2nd row(index 2 means 3rd row including header)
const secondRowcells:Locator=rows.nth(2).locator("td");
const secondRowText:string[]=await secondRowcells.allInnerTexts();
console.log("data from 2nd row",secondRowText);

await expect(secondRowcells).toHaveText(['Learn Java', 'Mukesh', 'Java', '500']);

console.log("============Printing 2nd row data=================================");
for(let text of secondRowText){
    console.log(text);  
}
//4 Read all data from the table(excluding header)
console.log("****Printing all data from the table****");
const allRowdata=await rows.all();
console.log("    Bookname  Author   Subject   Price");
for(let row of allRowdata.slice(1)){//excluding header
  const cols = await row.locator("td").allInnerTexts();
  console.log(cols.join(" \t "));
}

//print book names where author is Mukesh
console.log("****Printing book names where author is Mukesh****");
for(let row of allRowdata.slice(1)) {

  const cells = await row.locator("td").allInnerTexts();
  const author = cells[1];
  const bookName = cells[0];


   if(author==="Mukesh"){
    console.log(`${bookName} - ${author}`);
  }

//5.calculate total price of all books
console.log("****Calculating total price of all books****");
let totalPrice:number=0;  
for(let row of allRowdata.slice(1)) {

  const cells = await row.locator("td").allInnerTexts();
  const price = parseInt(cells[3]);
  totalPrice+=price;
}
console.log(`Total price of all books: ${totalPrice}`);


}});
