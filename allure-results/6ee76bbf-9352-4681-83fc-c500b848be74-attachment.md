# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: test_fixtures.spec.ts >> login_invalide_fixtures
- Location: tests\test_fixtures.spec.ts:14:1

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: locator('[datatest=\'error\']')
Expected: "Epic sadface: Username and password do not match any user in this service"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toHaveText" locator('[datatest=\'error\']') with timeout 5000ms
  - waiting for locator('[datatest=\'error\']')

```

```yaml
- text: Swag Labs
- main:
  - form "Login":
    - textbox "Username": standard_us
    - textbox "Password": secret_sau
    - alert:
      - button "Dismiss error"
      - text: "Epic sadface: Username and password do not match any user in this service"
    - button "Login"
  - heading "Accepted usernames are:" [level=4]
  - text: standard_user locked_out_user problem_user performance_glitch_user error_user visual_user
  - heading "Password for all users:" [level=4]
  - text: secret_sauce
```

# Test source

```ts
  1  | import{test, expect} from "../fixtures/test_base"
  2  | 
  3  | 
  4  | test("login_valide_fixtures",{tag:"@fix"}, async ({page})=>{
  5  | 
  6  |     await page.fill("#user-name","standard_user")
  7  |     await page.fill("#password","secret_sauce")
  8  |     await page.click("#login-button",)
  9  |     await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
  10 | 
  11 | })
  12 | 
  13 | 
  14 | test("login_invalide_fixtures",{tag:"@fixxx"}, async ({page})=>{
  15 | 
  16 |     await page.fill("#user-name","standard_us")
  17 |     await page.fill("#password","secret_sau")
  18 |     await page.click("#login-button",)
  19 |     await expect(page).toHaveURL("https://www.saucedemo.com")
> 20 |     await expect(page.locator("[datatest='error']")).toHaveText("Epic sadface: Username and password do not match any user in this service")
     |                                                      ^ Error: expect(locator).toHaveText(expected) failed
  21 | 
  22 | })
  23 | 
  24 | 
  25 | 
  26 | 
  27 | 
  28 | 
  29 | 
  30 | 
  31 | 
  32 | 
  33 | 
  34 | 
  35 | 
  36 | 
  37 | 
  38 | 
  39 | 
```