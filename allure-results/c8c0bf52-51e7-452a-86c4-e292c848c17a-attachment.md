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

Locator: locator('datatest=[\'error\']')
Expected: "Epic sadface: Username and password do not match any user in this service"
Error: Unknown engine "datatest" while parsing selector datatest=['error']

Call log:
  - Expect "toHaveText" locator('datatest=[\'error\']') with timeout 5000ms
  - waiting for locator('datatest=[\'error\']')

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]: Swag Labs
  - main [ref=e5]:
    - form "Login" [ref=e9]:
      - textbox "Username" [ref=e11]: standard_us
      - textbox "Password" [ref=e15]: secret_sau
      - alert [ref=e19]:
        - button "Dismiss error" [ref=e20] [cursor=pointer]
        - text: "Epic sadface: Username and password do not match any user in this service"
      - button "Login" [active] [ref=e23] [cursor=pointer]
    - generic [ref=e25]:
      - generic [ref=e26]:
        - heading "Accepted usernames are:" [level=4] [ref=e27]
        - text: standard_userlocked_out_userproblem_userperformance_glitch_usererror_uservisual_user
      - generic [ref=e28]:
        - heading "Password for all users:" [level=4] [ref=e29]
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
> 20 |     await expect(page.locator("datatest=['error']")).toHaveText("Epic sadface: Username and password do not match any user in this service")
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