
import {test,expect} from "@playwright/test"

test.beforeEach("login", async({page})=>{
 await page.goto("https://www.saucedemo.com/")
    await expect(page).toHaveTitle("Swag Labs")
await page.locator("#user-name").fill("standard_user")
await page.locator("#password").fill("secret_sauce")
await page.locator("#login-button").click()
await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
})



     test("add product", {tag:["@e2e","@TNR"]},async({page})=>{
     await page.locator("#add-to-cart-sauce-labs-backpack").click()
    await expect(page.locator("#remove-sauce-labs-backpack")).toHaveText("Remove")
    await expect(page.locator("[data-test='shopping-cart-link']")).toHaveText("1")
  await page.locator(".shopping_cart_link").click()

  await expect(page).toHaveURL("https://www.saucedemo.com/cart.html")



})


