import {expect,test } from "@playwright/test";

test("test1",()=>{
    console.log("add employee");
    
})
test("test2",()=>{
    console.log("edit employee");
    
})
test("test3",()=>{
    console.log("delete employee");
    
})
test.beforeAll(async()=>{
    console.log("database connectivity-->beforeall");
    
})
test.beforeEach(async()=>{
    console.log("navigate and login -->beforeeach");
    
})
test.afterAll(async()=>{
    console.log("closing database connectivity-->Afterall");
    
})
test.afterEach(async()=>{
    console.log("Closing browser and logout-->aftereach");
    
})