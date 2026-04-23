import{test,expect,Locator} from "@playwright/test";
test("Veify multi dropdown",async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
     const multiValue:Locator=page.locator('#colors');
     //await multiValue.selectOption(['Red','Blue','Green']);//using visible text
    // await multiValue.selectOption(['red','Blue','Green']);//using value attribute
    //await multiValue.selectOption([{label:'Red'},{label:'Blue'},{label:'Green'}]);
    await multiValue.selectOption([{index:0},{index:2},{index:4}]);

     await multiValue.scrollIntoViewIfNeeded();
     await page.waitForTimeout(3000);

     const multiOption:Locator=page.locator('#colors>option');
     await expect(multiOption).toHaveCount(7);

     const multiOptionvalues:string[]= (await multiOption.allTextContents()).map(text=>text.trim());

    console.log(multiOptionvalues);
    expect(multiOptionvalues).toContain('Red');

    for( const option of multiOptionvalues){
        console.log(option);
    }

    
});