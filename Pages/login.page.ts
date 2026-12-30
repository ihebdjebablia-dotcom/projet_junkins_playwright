    import { Page } from "@playwright/test"
    export class loginPom {
        readonly  page:Page

    constructor(p:Page){
        this.page=p
    }
    //definir les locators
    elements={
        username:()=>this.page.locator("#user-name"),
        password:()=>this.page.locator("#password"),
        button:()=>this.page.locator("#login-button"),
        msgerr:()=>this.page.locator("[data-test='error']")


    }
    // definir les methodes 
    async set_username (a:string){
        await this.elements.username().fill(a)
        
    }
    async set_password (b:string){
        await this.elements.password().fill(b)
        
    }
    async click_button (){
        await this.elements.button().click()
        
    }
    // on a utiliser return car elle return un resulta 
    // cette methode elle me permet de recuperer le msg derreur sans promise elle return un locator 
     //  si ya pas daction on recupere que le locator
     // action  dans test cest .action
    message_erreur (){
        return this.elements.msgerr()
        
    }
    // cest a dire en return un message sous le format dun string et diff de null
    // action dans test cest .tobe 
    async getMessageErreur ():Promise <string|null> {
        return await this.elements.msgerr().textContent()
    }
    //cette methode va me retourner seulement la visibilite de lelement 
    //async==> await + action ; 
   
    async messageVisible ():Promise <boolean> {
        return await  this.elements.msgerr().isVisible()
    }
    // cette methode regroupe dautre methode
    async login_app(a:string,b:string){
        await this.set_username(a)
        await this.set_password(b)
        await this.click_button()

    }



    }
