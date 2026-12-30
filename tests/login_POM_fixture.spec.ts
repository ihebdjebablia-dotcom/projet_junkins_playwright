import{test, expect} from "../fixtures/fixturePOM_base"


test("login_valide ",{tag:"@fixxxxXX"}, async ({logged_POM_valide})=>{

await expect(logged_POM_valide.page).toHaveURL("https://www.saucedemo.com/inventory.html")
})

test("login_invalide ",{tag:"@fixxxxXX"}, async ({logged_POM_invalid})=>{
  
await expect(await logged_POM_invalid.messageVisible()).toBe(true)
})

