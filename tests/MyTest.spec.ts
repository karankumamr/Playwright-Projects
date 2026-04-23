import {test, expect} from "@playwright/test";



//fixture:global variable :Page ,browser  
test("Verify Page title",async ({page})=>{
  await page.goto("https://www.facebook.com/"); 
  let title:string=await page.title();
  console.log("Title:",title);
    await expect(page).toHaveTitle("Facebook – log in or sign up");

    console.log("Current URL:", page.url());


})