import{test, expect} from "../fixtures/test_base"


test("login_valide_fixtures",{tag:"@fix"}, async ({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.fill("#user-name","standard_user")
    await page.fill("#password","secret_sauce")
    await page.click("#login-button",)
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")

})


test("login_invalide_fixtures",{tag:"@fixxx"}, async ({page})=>{

    await page.fill("#user-name","standard_us")
    await page.fill("#password","secret_sau")
    await page.click("#login-button",)
    await expect(page).toHaveURL("https://www.saucedemo.com")
    await expect(page.locator("[data-test='error']")).toHaveText("Epic sadface: Username and password do not match any user in this service")

})
















