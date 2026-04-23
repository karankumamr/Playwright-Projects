import {test,expect} from "@playwright/test";

test.beforeAll("Before All",async({page})=>{    

    console.log("This is before all ....");

   });
test.afterAll("After All",async({page})=>{

    console.log("This is after all ...."); 
 });

 test.beforeEach("Before Each",async({page})=>{

    console.log("This is before each ...."); 
 });

test.afterEach("After Each",async({page})=>{       
    console.log("This is after each ....");
 });

 test("test1", async ({ page }) => {

        console.log("this is test1");
    });

    test("test2", async ({ page }) => {

        console.log("this is test2");
    });