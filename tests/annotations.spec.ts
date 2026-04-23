import  {test,expect} from "@playwright/test";



test("test 1", async ({ page }) => {
  await page.goto('https://www.demoblaze.com/');
  await expect(page).toHaveTitle('STORE');
  
});

test.skip("test 2", async ({ page }) => {
  await page.goto('https://www.demoblaze.com/');
  await expect(page).toHaveTitle('STORE');
  
});

test("test 3", async ({ page,browserName }) => {
    test.skip(browserName === 'firefox', 'Skipping test on firefox');
  await page.goto('https://www.demoblaze.com/');
  await expect(page).toHaveTitle('STORE');  });

test.fail("test 4", async ({ page }) => {
  await page.goto('https://www.demoblaze.com/');
  await expect(page).toHaveTitle('STORE');});
