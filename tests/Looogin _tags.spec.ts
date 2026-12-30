
import {test,expect} from "@playwright/test"

test("login valide",{tag: ["@e2e","@TNR"]} ,async ({page}) =>{
    // viste du site 
    await page.goto("https://www.saucedemo.com")
    await expect(page).toHaveTitle("Swag Labs")
    // saisir user name 
    
    await page.getByRole("textbox",{name:"Username"}).fill("standard_user")
    
    // saisir md passe 
    
    await page.getByRole("textbox",{name :"Password"}).fill("secret_sauce")
    // cliquer sur login 
    
    await page.getByRole("button",{name :"Login"}).click()
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
})



test("login invalide",{tag : ["@INVALIDE","@TNR"]} ,async ({page}) =>{
    // viste du site 
    await page.goto("https://www.saucedemo.com")
    await expect(page).toHaveTitle("Swag Labs")
    // saisir user name 
    
    await page.getByRole("textbox",{name:"Username"}).fill("iheb")
    // saisir md passe 
    
    await page.getByRole("textbox",{name: "Password"}).fill("iheb")
    // cliquer sur login 
    
  await page.getByRole("button",{name :"Login"}).click()
    //message affichier
    
await expect(page.getByRole("alert",)).toHaveText("Epic sadface: Username and password do not match any user in this service")

})