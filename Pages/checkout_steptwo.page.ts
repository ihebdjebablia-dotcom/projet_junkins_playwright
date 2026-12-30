    import { Page } from "@playwright/test"
    export class checkout2Pom {
        readonly  page:Page

    constructor(p:Page){
        this.page=p
    }
    //definir les locators
    elements={
        button_finish:()=>this.page.locator("#finish"),
        



    }
    // definir les methodes 
    
    async click_button_finish (){
        await this.elements.button_finish().click()
        
    }

   
     
    

    }
