import{test , expect} from "@playwright/test"
import { ProductPom  } from "../Pages/product.page"
import { loginPom } from "../Pages/login.page"
let bb:ProductPom
let lp:loginPom
test.beforeEach("login",async ({page})=>{
await page.goto("https://www.saucedemo.com/")
lp = new loginPom(page)
bb = new ProductPom(page)
await lp.set_username("standard_user")
await lp.set_password("secret_sauce")
await lp.click_button()
await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")

})


test ("test ajout produit",{tag:"@iheb2"}, async ({page})=>{
    await bb.clickButtonAdd()
    await bb.ClickCart()
    await expect(bb.verifiremove()).toBeVisible()
    await expect(bb.getnbProduit()).toHaveText("1")
    await bb.ClickCart()
    await expect(page).toHaveURL("https://www.saucedemo.com/cart.html")
    
})


