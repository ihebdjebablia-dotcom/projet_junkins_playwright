    import { Page } from "@playwright/test"
    export class checkoutcompletePom {
        readonly  page:Page

    constructor(p:Page){
        this.page=p
    }
    //definir les locators
    elements={
        message_merci:()=>this.page.locator(".complete-header"),
        button_back_home:()=>this.page.locator("#back-to-products"),
        



    }
    // definir les methodes 
    
    async click_button_back_home (){
        await this.elements.button_back_home().click()
        
    }

    


    getmessagemerci (){
    return this.elements.message_merci()
        
    }

    }
