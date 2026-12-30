# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login_POM_fixture.spec.ts >> login_valide 
- Location: tests\login_POM_fixture.spec.ts:4:1

# Error details

```
Error: Playwright Test did not expect test() to be called here.
Most common reasons include:
- You are calling test() in a configuration file.
- You are calling test() in a file that is imported by the configuration file.
- You have two different versions of @playwright/test. This usually happens
  when one of the dependencies in your package.json depends on @playwright/test.
- You are calling test() from an async test.describe() block. Only sync ones are supported.
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]: Swag Labs
  - main [ref=e5]:
    - form "Login" [ref=e9]:
      - textbox "Username" [ref=e11]: standard_user
      - textbox "Password" [ref=e13]: secret_sauce
      - button "Login" [ref=e15] [cursor=pointer]
    - generic [ref=e17]:
      - generic [ref=e18]:
        - heading "Accepted usernames are:" [level=4] [ref=e19]
        - text: standard_userlocked_out_userproblem_userperformance_glitch_usererror_uservisual_user
      - generic [ref=e20]:
        - heading "Password for all users:" [level=4] [ref=e21]
        - text: secret_sauce
```

# Test source

```ts
  1  | import{test, expect} from "../fixtures/fixturePOM_base"
  2  | 
  3  | 
  4  | test("login_valide ",{tag:"@fixxxxXX"}, async ({logged_POM_valide})=>{
  5  | 
  6  | await expect(logged_POM_valide.page).toHaveURL("https://www.saucedemo.com/inventory.html")
  7  | 
  8  | 
> 9  | test("login_invalide ",{tag:"@fixxxxXX"}, async ({logged_POM_invalid})=>{
     |  ^ Error: Playwright Test did not expect test() to be called here.
  10 |   
  11 | await expect(await logged_POM_invalid.messageVisible()).toBe(true)
  12 | })
  13 | })
  14 | 
```