# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: test_fixtures_pro.spec.ts >> login_valide 
- Location: tests\test_fixtures_pro.spec.ts:4:1

# Error details

```
Error: browserContext.newPage: Target page, context or browser has been closed
Browser logs:

<launching> C:\Users\PC\AppData\Local\ms-playwright\firefox-1589\firefox\firefox.exe -no-remote -headless -profile C:\Users\PC\AppData\Local\Temp\playwright_firefoxdev_profile-9L9lv2 -juggler-pipe -silent
<launched> pid=3056
[pid=3056][err] *** You are running in headless mode.
[pid=3056][out] 
[pid=3056][out] Juggler listening to the pipe
[pid=3056][out] Crash Annotation GraphicsCriticalError: |[0][GFX1-]: RenderCompositorSWGL failed mapping default framebuffer, no dt (t=2.26001) [GFX1-]: RenderCompositorSWGL failed mapping default framebuffer, no dt
[pid=3056][err] JavaScript error: , line 0: uncaught exception: out of memory
[pid=3056][err] JavaScript error: , line 0: uncaught exception: out of memory
[pid=3056][err] JavaScript error: chrome://juggler/content/Helper.js, line 82: NS_ERROR_FAILURE: Component returned failure code: 0x80004005 (NS_ERROR_FAILURE) [nsIWebProgress.removeProgressListener]
[pid=3056] <gracefully close start>
```