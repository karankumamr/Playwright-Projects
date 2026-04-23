import {test, expect,Page} from '@playwright/test';
let page: Page;

test.beforeAll(async ({ browser }) => {
  page = await browser.newPage();
  await page.goto('https://www.demoblaze.com/');
});



 
   
test.beforeEach('Login', async () => {
    await page.getByRole('link', { name: 'Log in' }).click();
    await page.locator('#loginusername').fill('pavanol');   
    await page.locator('#loginpassword').fill('test@123');
    await page.getByRole('button', { name: 'Log in' }).click(); 
    await page.waitForTimeout(5000);

});

test.afterEach('Logout', async () => {
    await page.getByRole('link', { name: 'Log out' }).click();
    await page.waitForTimeout(5000);
});

test.describe('Product Tests', async() => {  

test('find number of products',async () => {
    const products= page.locator('.card.h-100');
    const count= await products.count();
    console.log("number of products are "+count);   
    await expect(products).toHaveCount(9);
});

test('Add product to cart',async () => { 
  await page.getByRole('link', { name: 'Samsung galaxy s6' }).click();
  page.once('dialog', async(dialog) => {
   expect(dialog.message()).toContain('Product added');
    dialog.accept();
  });
  await page.getByRole('link', { name: 'Add to cart' }).click();
console.log("Product added to cart");
   });
});

test.afterAll(async () => {
  await page.close();
});