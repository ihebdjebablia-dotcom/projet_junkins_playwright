import{test , expect} from "@playwright/test"
import { ProductPom  } from "../Pages/product.page"
import { loginPom } from "../Pages/login.page"
import { CartPom } from "../Pages/carte.page"
import { checkoutPom } from "../Pages/checkout_stepone.page"
import { checkout2Pom } from "../Pages/checkout_steptwo.page"
import { checkoutcompletePom } from "../Pages/checkout_complete.page"
//declaration des variables pour recuperer les instances 
let bb:ProductPom
let lp:loginPom
let kk:CartPom
let mm:checkoutPom
let pp:checkout2Pom
let zz:checkoutcompletePom


test.beforeEach("login",async ({page})=>{
await page.goto("https://www.saucedemo.com/")
// etape suivante pour initialiser les variables qui recupere les instances 

lp = new loginPom(page)
bb = new ProductPom(page)
kk = new CartPom (page)
mm = new checkoutPom (page)
pp= new checkout2Pom(page)
zz= new checkoutcompletePom(page)
//await lp.set_username("standard_user")
//await lp.set_password("secret_sauce")
//await lp.click_button()
await lp.login_app("standard_user","secret_sauce") //30 <==> 27,28,29
await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")

})


test ("test e2e ACHAT produit",{tag:"@ihab"}, async ({page})=>{
    await bb.clickButtonAdd()
    await expect(bb.verifiremove()).toBeVisible()

    await expect(bb.getnbProduit()).toHaveText("1")
    await bb.ClickCart()
    await expect(page).toHaveURL("https://www.saucedemo.com/cart.html")
    await expect(kk.getnbProduitcart()).toHaveText("1")
    await kk.click_button_remove()
    await expect(kk.getnbProduitcart()).toBeHidden()
    await kk.click_button_continue()
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
    await expect(bb.getnbProduit()).toBeHidden()
    await bb.clickButtonAdd()
    await bb.clickButtonAdd2()
    await expect(bb.verifiremove()).toBeVisible()
    await expect(bb.verifiremove2()).toBeVisible() 
    await expect(bb.getnbProduit()).toHaveText("2")
    await bb.ClickCart()
    await expect(page).toHaveURL("https://www.saucedemo.com/cart.html")
    await expect(kk.getnbProduitcart()).toHaveText("2")
    await kk.click_checkout()
    await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html")
    await mm.set_first_name("iheb")
    await mm.set_last_name("dj")
    await mm.set_code_postale("93450")
    await mm.click_button_continue_checkout()
    await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-two.html")
    await pp.click_button_finish()
    await expect(page).toHaveURL("https://www.saucedemo.com/checkout-complete.html")
    await expect(zz.getmessagemerci()).toHaveText("Thank you for your order!")
    await zz.click_button_back_home()
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")


})











































