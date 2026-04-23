
import{test,expect,Locator} from "@playwright/test";

test("Verify products",async ({page})=>{
//starts-with
    await page.goto("https://demowebshop.tricentis.com/");
    const buildingProducts: Locator=page.locator("//h2//a[starts-with(@href,'/build')]");
const count:number =await buildingProducts.count();
expect(count).toBeGreaterThan(0);

//text()
const link:Locator=page.locator("//a[text()='Register']");
await expect(link).toBeVisible();



const lastItem:Locator=page.locator("//div[@class='column follow-us']//ul/li[last()]");
await expect(lastItem).toBeVisible();
console.log("last item ",await lastItem.textContent());

const postionItem:Locator=page.locator("//div[@class='column follow-us']//ul/li[position()=3]");
await expect(postionItem).toBeVisible();
console.log("positional element",await postionItem.textContent());


});
