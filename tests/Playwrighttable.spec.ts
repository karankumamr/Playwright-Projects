import{test,expect,Locator} from "@playwright/test";

test("comparing methods",async({page})=>{
 
   await page.goto("https://demowebshop.tricentis.com/");
  const products:Locator= page.locator('.product-title');//6

  //innerText() vs textContent()
 //console.log(await products.nth(1).innerText());
 //console.log(await products.nth(1).textContent());


 const count= await products.count();
 for(let i=0;i<count;i++)
 {
 //const productsNames= await products.nth(i).innerText();
 //console.log(productsNames);

 const productName:string|null=await products.nth(i).textContent();
 console.log(productName?.trim());


 }
 //allInnerText() vs allTextContent()
/*console.log("*****comparing allInnerText() and allTextContent()*******");

 //const productname:string[]=await products.allInnerTexts();
 //console.log("product names captured by allInnerText():",productname);

 const productNames:string[]=await products.allTextContents();
 console.log("product names captured by allTextContent()",productNames);

 const productNameTrimmed:string[]=productNames.map(text=>text.trim());
 console.log("product names after trimmed",productNameTrimmed);
  */

 const productLocators:Locator[]=await products.all();
 console.log(productLocators);
// console.log(await productLocators[1].innerText());
console.log("****all text*******");
/*for(let productloc of productLocators){
    console.log(await productloc.innerText());
}*/
for(let i in productLocators)
{
    console.log(await productLocators[i].innerText());
}
});




