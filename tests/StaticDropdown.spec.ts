import{test,expect,Locator} from "@playwright/test";
test("Verify search box", async({page})=>{

    await page.goto("https://www.flipkart.com/");
   await page.locator("input[name='q']").fill("Iphone");
 await page.waitForTimeout(5000);

  const options:Locator= page.locator("ul>li");

 const count=await options.count();
 console.log("Number of suggested options",count);
 await page.waitForTimeout(3000);

 //console.log("5th options",await options.nth(5).innerText());
console.log("Printing all the auto suggestions")
 /*for(let i=0;i<count;i++){
 //  console.log(await options.nth(i).innerText());
 console.log(await options.nth(i).textContent());
 }*/
 //Select click on the smartphone option
 for(let i=0;i<count;i++){
  const text=await options. nth(i).innerText();
  if(text=='smartphone'){
    await options.nth(i).click();
    break;
  }
 }

});