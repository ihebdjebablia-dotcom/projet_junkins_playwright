    import {test , expect} from "@playwright/test"
    import { loginPom } from "../Pages/login.page"
    let lp:loginPom

    test.beforeEach("test log",async ({page})=>{
        await page.goto("https://www.saucedemo.com/")
        lp = new loginPom(page)


    })
    test("login valid",{tag:"@pom"},async ({page})=>{
        await lp.set_username("standard_user")
        await lp.set_password("secret_sauce")
        await lp.click_button()
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")

    })


test ("login invalid",{tag:"@invalid"},async({page})=>{
await lp.set_username("iheb")
await lp.set_password("123")
await lp.click_button()
//await expect(lp.message_erreur()).toHaveText("Epic sadface: Username and password do not match any user in this service")

await expect(await lp.getMessageErreur()).toBe("Epic sadface: Username and password do not match any user in this service")


await expect(await lp.messageVisible()).toBe(true)


})



















                                    