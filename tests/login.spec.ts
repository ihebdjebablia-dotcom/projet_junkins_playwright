
import {test,expect} from "@playwright/test"
//hooks : executer auto avant ey=t apres chaque test
test.beforeEach("Setup", async ({page})=>{
// viste du site 
    await page.goto("https://www.saucedemo.com")
    await expect(page).toHaveTitle("Swag Labs")
})

test.afterEach("TearDown", async ({page}, testinfo)  =>{
    console.log('nom du test:',testinfo.title )
    console.log("statu du test :",testinfo.status)
    console.log('temp dexecution :', testinfo.duration)


    await page.screenshot({path:`screenshots/${testinfo.title}.png`,fullPage:true})
    await page.context().clearCookies()
    await page.evaluate(()=>localStorage.clear())

})

//test.afterEach("TearDown", async ({page})=>{
//await page.screenshot({path:"login_invalide.png",fullPage:true})
//})


test("login valide",async ({page}) =>{
    //await page.goto("https://www.saucedemo.com")
    //await expect(page).toHaveTitle("Swag Labs")
    // saisir user name 
    await page.locator("#user-name").fill("standard_user")
    // saisir md passe 
    await page.locator("#password").fill("secret_sauce")
    // cliquer sur login 
    await page.locator("#login-button").click()
    
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
    //capture d'ecran
//await page.screenshot({path:"login_valide__.png",fullPage:true})
})



test("login invalide",async ({page}) =>{
  //await page.goto("https://www.saucedemo.com")
    //await expect(page).toHaveTitle("Swag Labs")
    // saisir user name 
    await page.locator("#user-name").fill("iheb")
    // saisir md passe 
    await page.locator("#password").fill("iheb")
    // cliquer sur login 
    await page.locator("#login-button").click()

    //message affichier
await expect(page.locator("[data-test='error']")).toHaveText("Epic sadface: Username and password do not match any user in this service")
//capture decran
//await page.screenshot({path:"login_invalide.png",fullPage:true})
})


