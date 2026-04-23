import{test,expect,Locator} from "@playwright/test"

test("Verify checkboxes",async ({page})=>{


   await page.goto("https://tutorialsninja.com/demo/index.php");
    const phones: Locator=page.locator("//h4//a");
  const linksofPhones:number= await phones.count();
  console.log("No. of Phones ",linksofPhones);
  expect(linksofPhones).toBeGreaterThan(0);
 // console.log(await boxes.textContent);//Error :Strict mode violations

/*console.log("First Phone",await phones.first().textContent());
console.log("Nth phone",await phones.nth(2).textContent());
console.log("second phone",await phones.last().textContent());
*/
let Phonetitles:string[] =await phones.allTextContents();//getting all the products into an array
console.log("All phone names",Phonetitles);
for(let x of Phonetitles)
{
    console.log(x);
}

//Starts-with()
/*const buildingProducts:Locator=page.locator("//h2/a[starts-with(@href,'/build')]");//return multiple elements
const count : number=await buildingProducts.count();
expect(count).toBeGreaterThan(0);
*/
const buildingProducs:Locator=page.locator("//h2//a[starts-with(@href,'/build')]");
const count: number=await buildingProducs.count();
expect(count).toBeGreaterThan(0);




    
});