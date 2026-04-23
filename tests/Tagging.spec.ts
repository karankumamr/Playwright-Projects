import {test,expect} from "@playwright/test";

test("@sanity @regression check title of the home page",async({page})=>{   

    await page.goto("https://www.demoblaze.com/");
    await expect(page).toHaveTitle("STORE");

 });
 test("check title of the homepage",{tag:'@sanity'},async({page})=>{

    await page.goto("https://www.demoblaze.com/");
    await expect(page).toHaveTitle("STORE");

});