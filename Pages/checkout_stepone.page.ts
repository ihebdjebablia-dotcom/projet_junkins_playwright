    import { Page } from "@playwright/test"
    export class checkoutPom {
        readonly  page:Page

    constructor(p:Page){
        this.page=p
    }
    //definir les locators
    elements={
        champ_first_name:()=>this.page.locator("#first-name"),
        champ_last_name:()=>this.page.locator("#last-name"),
        champ_code_postale:()=>this.page.locator("#postal-code"),
        button_continue_checkout:()=>this.page.locator("#continue")



    }
    // definir les methodes 
    
    async click_button_continue_checkout (){
        await this.elements.button_continue_checkout().click()
        
    }

    async set_first_name (a:string){
        await this.elements.champ_first_name().fill(a)
        
    }
    async set_last_name (a:string){
        await this.elements.champ_last_name().fill(a)
        
    }

    async set_code_postale (a:string){
        await this.elements.champ_code_postale().fill(a)
        
    }
     
    

    }
