import {test} from "@playwright/test";

test("screenshot test",async({page})=>{ 


    await page.goto("https://demowebshop.tricentis.com/");
    const timestamp=Date.now();
    //Page screenshot
   // await page.screenshot({path:'Screenshots/'+'homepage'+timestamp+'.png'});


    //await page.screenshot({path:'Screenshots/'+'homepage'+timestamp+'.png',fullPage:true});//full page screenshot

   //const logo= page.locator("img[alt='Tricentis Demo Web Shop']")
  //await logo .screenshot({path:'Screenshots/'+'logo'+timestamp+'.png'});//element screenshot   

  const productGrid= page.locator('.product-grid.home-page-product-grid');
  await productGrid.screenshot({path:'Screenshots/'+'productgrid'+timestamp+'.png'});//section screenshot    

}) 
test.only("screenshot test from config",async({page})=>{ 
  

  await page.goto('https://www.demoblaze.com/');
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').click();
  await page.locator('#loginusername').fill('pavanol');

  await page.locator('#loginpassword').fill('test@123xxx');
    await page.getByRole('button', { name: 'Log out' }).click();
 
  
}) ;