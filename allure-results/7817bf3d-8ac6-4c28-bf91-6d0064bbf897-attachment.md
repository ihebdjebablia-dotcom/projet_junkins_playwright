# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: test_fixtures_pro.spec.ts >> login_invalide 
- Location: tests\test_fixtures_pro.spec.ts:10:1

# Error details

```
ReferenceError: page is not defined
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]: Swag Labs
  - main [ref=e5]:
    - form "Login" [ref=e9]:
      - textbox "Username" [ref=e11]: standard_userr
      - textbox "Password" [ref=e15]: secret_saucerr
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
  1  | import{test, expect} from "../fixtures/test_pro_base"
  2  | 
  3  | 
  4  | test("login_valide ",{tag:"@fixxxx"}, async ({loggedPage})=>{
  5  | 
  6  | await expect(loggedPage).toHaveURL("https://www.saucedemo.com/inventory.html")
  7  | })
  8  | 
  9  | 
  10 | test("login_invalide ",{tag:"@fixxxx"}, async ({invalid_loggedpage})=>{
  11 |   
> 12 | await expect(invalid_loggedpage.locator("[data-test='error']")).toHaveText("Epic sadface: Username and password do not match any user in this service")
     |              ^ ReferenceError: page is not defined
  13 | 
  14 | })
```