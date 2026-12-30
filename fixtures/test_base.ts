import { expect , test as Base } from "@playwright/test" //as base pour assuerer que cest un Objet pre a lemploi 
export const test = Base.extend({  // garce a extend que je peut ajouter ou modifier les fixtures // le test ici cest le test costume quon va utiliser apres dans nos cas de test
    page:async ({page},use)=>{   // cest une fonction qui permet de transmettre cette page au test

        await page.goto("https://www.saucedemo.com/")
        await  use (page) // page preparer a lexecuter dans le cas de test 

}

})

export {expect} // rexport expect pour le reutiliser dans notre fichier test 





