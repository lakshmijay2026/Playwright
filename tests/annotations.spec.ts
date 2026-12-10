import {test} from "@playwright/test"

test("test1",()=>{
    console.log("test 1");
    

})
// test.skip("test2",()=>{
//     console.log("test 2");
    

// })
// test.only("test3",()=>{
//     console.log("test 3");
    

// })
// test.fail("test4",async ({page})=>{
//     await page.goto("https://www.instagram.com/?hl=en")
//     await page.goto("www.insta.com/?hl=en")
//     console.log("test 4");
// })
// test.fixme("test5",({page})=>{
//     page.goto("www.fcebook.com")
//     console.log("test 5");
// })
// test("test6",async({page})=>{
//     console.log(test.info().timeout);    
//     test.slow();
//     console.log(test.info().timeout);
//     await page.goto("https://www.instagram.com/?hl=en")
//     console.log("test 6");
// })

test.describe("Login group",()=>{

test("test1-Valid Login",()=>{
    console.log("Valid Login");
})
test("test1- Invalid Login",()=>{
    console.log("invalid Login");
})
})
// test("slow test",async({page})=>{
// test.setTimeout(60000)
// await page.goto("https://www.instagram.com/?hl=en")
// console.log(test.info().timeout);

// })

