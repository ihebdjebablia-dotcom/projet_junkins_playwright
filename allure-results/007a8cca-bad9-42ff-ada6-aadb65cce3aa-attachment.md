# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: test_fixtures_pro.spec.ts >> login_valide 
- Location: tests\test_fixtures_pro.spec.ts:4:1

# Error details

```
Error: browserType.launch: Failed to launch the browser process.
Browser logs:

<launching> C:\Users\PC\AppData\Local\ms-playwright\firefox-1589\firefox\firefox.exe -no-remote -headless -profile C:\Users\PC\AppData\Local\Temp\playwright_firefoxdev_profile-jESPs0 -juggler-pipe -silent
<launched> pid=21924
[pid=21924][err] *** You are running in headless mode.
[pid=21924][err] JavaScript error: resource://gre/modules/amManager.sys.mjs, line 37: uncaught exception: out of memory
[pid=21924] <process did exit: exitCode=2147483651, signal=null>
[pid=21924] starting temporary directories cleanup
Call log:
  - <launching> C:\Users\PC\AppData\Local\ms-playwright\firefox-1589\firefox\firefox.exe -no-remote -headless -profile C:\Users\PC\AppData\Local\Temp\playwright_firefoxdev_profile-jESPs0 -juggler-pipe -silent
  - <launched> pid=21924
  - [pid=21924][err] *** You are running in headless mode.
  - [pid=21924][err] JavaScript error: resource://gre/modules/amManager.sys.mjs, line 37: uncaught exception: out of memory
  - [pid=21924] <process did exit: exitCode=2147483651, signal=null>
  - [pid=21924] starting temporary directories cleanup
  - [pid=21924] <gracefully close start>
  - [pid=21924] <kill>
  - [pid=21924] <skipped force kill spawnedProcess.killed=false processClosed=true>
  - [pid=21924] finished temporary directories cleanup
  - [pid=21924] <gracefully close end>

```