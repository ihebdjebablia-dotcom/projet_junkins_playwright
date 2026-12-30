import { expect , test as Base, Page } from "@playwright/test" 
type Fixtures = {
    loggedPage:Page
    invalid_loggedpage:Page

}


export const test = Base.extend<Fixtures>({ 
    loggedPage:async ({page},use)=>{   
    await page.goto("https://www.saucedemo.com/")
    await page.fill("#user-name","standard_user")
    await page.fill("#password","secret_sauce")
    await page.click("#login-button",)
    
    await  use (page)

}
,
 invalid_loggedpage:async ({page},use)=>{   
    await page.goto("https://www.saucedemo.com/")
    await page.fill("#user-name","standard_userr")
    await page.fill("#password","secret_saucerr")
    await page.click("#login-button",)
    
    await  use (page)
 }

})
export {expect} 
