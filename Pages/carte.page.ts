    import { Page } from "@playwright/test"
    export class CartPom {
        readonly  page:Page

    constructor(p:Page){
        this.page=p
    }
    //definir les locators
    elements={
        button_remove:()=>this.page.locator("#remove-sauce-labs-backpack"),
        nb_product_cart:()=>this.page.locator(".shopping_cart_badge"),
        button_continue_shopping:()=>this.page.locator("#continue-shopping"),
        button_checkout:()=>this.page.locator("#checkout")



    }
    // definir les methodes 
    
    async click_button_remove (){
        await this.elements.button_remove().click()
        
    }

    async click_button_continue (){
        await this.elements.button_continue_shopping().click()
        
    }
    async click_checkout (){
        await this.elements.button_checkout().click()
        
    }


    getnbProduitcart (){
       return this.elements.nb_product_cart()
    }

    }
