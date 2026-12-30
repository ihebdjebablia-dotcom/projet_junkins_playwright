import {Page} from "@playwright/test"
export class ProductPom{
    readonly page:Page

    constructor(p:Page){
        this.page=p
    }
elements={
        button_add_to_cart:()=>this.page.locator("#add-to-cart-sauce-labs-backpack"),
         button_add_to_cart2:()=>this.page.locator("#add-to-cart-sauce-labs-bike-light"),
        bUtton_cart:()=>this.page.locator("[data-test='shopping-cart-link']"),
        nombre_produit_cart:()=>this.page.locator("[data-test='shopping-cart-badge']"),
         verifi_remove:()=>this.page.locator("#remove-sauce-labs-backpack"),
         verifi_remove2:()=>this.page.locator("#remove-sauce-labs-bike-light")


}

    async clickButtonAdd(){
        await this.elements.button_add_to_cart().click()
    }

    async clickButtonAdd2(){
        await this.elements.button_add_to_cart2().click()
    }


    verifiremove(){
     return this.elements.verifi_remove()
    }

    verifiremove2(){
     return this.elements.verifi_remove2()
    }
    
    getnbProduit (){
       return this.elements.nombre_produit_cart()
    }

    async ClickCart(){
        await this.elements.bUtton_cart().click()
    }






}