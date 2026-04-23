import{test,expect,Locator} from "@playwright/test";


test("Verify Css Locators", async ({page})=>{

   await page.goto("https://demowebshop.tricentis.com/");
 /*  const searchbox:Locator=page.locator("input#small-searchterms");
   await searchbox.fill("T-Shirts");
  await page.waitForTimeout(3000);
*/
//await expect(page.locator("input#small-searchterms")).toBeVisible();
//await page.locator("input#small-searchterms").fill("T-Shirts");
//await page.locator("#small-searchterms").fill("banana");

//await page.locator("input[name=q]").fill("hero");

await page.locator("input.search-box-text[value='Search store']").fill("hero");

});