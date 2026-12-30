import { expect, test } from "@playwright/test";
import { CartPom } from "../Pages/carte.page";
import { loginPom } from "../Pages/login.page";
import { ProductPom } from "../Pages/product.page";
import { checkout2Pom } from "../Pages/checkout_steptwo.page";
import { checkoutPom } from "../Pages/checkout_stepone.page";
import { checkoutcompletePom } from "../Pages/checkout_complete.page";

let lp:loginPom


test.beforeEach("setup",async({page})=>{
await page.goto("https://www.saucedemo.com/")
lp=new loginPom(page)

})