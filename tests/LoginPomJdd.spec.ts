import {test, expect} from "@playwright/test"
import { loginPom } from "../Pages/login.page"
import fs from "fs"  // fs c'est un file system pour lire le fichier csv 
import {parse} from "csv-parse/sync" // permet dimporter un parseur pour convertir le csv en objet js
import path from "path" // pour detecter lemplacement de notre fichier de JDD
// direname cest le dossier courant

let lp:loginPom
const users=parse(fs.readFileSync(path.join(__dirname,'Data/jdd.csv')),{
columns:true, // la premiere ligne nest pas prise en consideration en tant que jdd (entete du tableau)
skip_empty_lines:true, // eliminer les lignes vides 

})


test("LoginJdd",{tag:"@ihoaaab"},async ({page})=>{


    lp = new loginPom(page)
for(const user of users!){// ! dans le ts cest le non null assetion undefined (elle sera jamais ni null ni undefined)
await page.goto("https://www.saucedemo.com/")
await lp.set_username(user!.username)
await lp.set_password(user!.password)
await lp.click_button()
if (user!.result=="ok"){

await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
}
else{
    await expect(await lp.messageVisible()).toBe(true)
}
}
})









