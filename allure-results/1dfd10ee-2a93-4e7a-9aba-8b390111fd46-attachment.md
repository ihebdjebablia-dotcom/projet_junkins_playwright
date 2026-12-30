# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: test_fixtures_pro.spec.ts >> login_valide + invalide
- Location: tests\test_fixtures_pro.spec.ts:4:1

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected: "https://www.saucedemo.com/inventory.html"
Received: "about:blank"
Timeout:  5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    13 × locator resolved to <html>…</html>
       - unexpected value "about:blank"

```

# Test source

```ts
  1 | import{test, expect} from "../fixtures/test_pro_base"
  2 | 
  3 | 
  4 | test("login_valide + invalide",{tag:"@fixxxx"}, async ({page})=>{
> 5 |     await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
    |                        ^ Error: expect(page).toHaveURL(expected) failed
  6 | 
  7 | })
```