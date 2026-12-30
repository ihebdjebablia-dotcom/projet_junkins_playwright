import { expect , test as Base, Page } from "@playwright/test" 
import { loginPom } from "../Pages/login.page"
type Fixtures = {
    visitUrl:Page
    logged_POM_valide:loginPom
    logged_POM_invalid:loginPom

}

export const test = Base.extend<Fixtures>({ 
visitUrl:async ({page},use)=>{
    await page.goto("https://www.saucedemo.com/")  
await use (page)
},


logged_POM_valide:async ({visitUrl},use)=>{

  const  lp = new loginPom(visitUrl)
    await lp.login_app("standard_user","secret_sauce")
    await use(lp)
},

logged_POM_invalid:async({visitUrl}, use)=>{

    const lp = new loginPom(visitUrl)
    await lp.login_app("kdkd","lskdl")
    await use(lp)
},


})

export {expect} 
