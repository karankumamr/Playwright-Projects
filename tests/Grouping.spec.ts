import { test, expect } from "@playwright/test";

test.describe("Grouping tests 1", () => {
    test("test1", async ({ page }) => {

        console.log("this is test1");
    });

    test("test2", async ({ page }) => {

        console.log("this is test2");
    });


});

test.describe("Grouping tests 2", () => {
    
test("test3", async ({ page }) => {

    console.log("this is test3 ");
});
test("test4", async ({ page }) => {

    console.log("this is test4");
});

});
    
