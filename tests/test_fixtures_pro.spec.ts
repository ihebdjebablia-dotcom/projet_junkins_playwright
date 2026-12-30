import{test, expect} from "../fixtures/test_pro_base"


test("login_valide ",{tag:"@PROP"}, async ({loggedPage})=>{

await expect(loggedPage).toHaveURL("https://www.saucedemo.com/inventory.html")
})


test("login_invalide ",{tag:"@PROP"}, async ({invalid_loggedpage})=>{
  
await expect(invalid_loggedpage.locator("[data-test='error']")).toHaveText("Epic sadface: Username and password do not match any user in this service")
                
})

                                                                                                                                                                                                                                                            





                                               