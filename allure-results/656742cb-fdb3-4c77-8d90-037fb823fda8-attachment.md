# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: test_fixtures_pro.spec.ts >> login_invalide 
- Location: tests\test_fixtures_pro.spec.ts:10:1

# Error details

```
Error: browserType.launch: Failed to launch the browser process.
Browser logs:

<launching> C:\Users\PC\AppData\Local\ms-playwright\firefox-1589\firefox\firefox.exe -no-remote -headless -profile C:\Users\PC\AppData\Local\Temp\playwright_firefoxdev_profile-qk66Cy -juggler-pipe -silent
<launched> pid=19228
[pid=19228] <process did exit: exitCode=3221225773, signal=null>
[pid=19228] starting temporary directories cleanup
Call log:
  - <launching> C:\Users\PC\AppData\Local\ms-playwright\firefox-1589\firefox\firefox.exe -no-remote -headless -profile C:\Users\PC\AppData\Local\Temp\playwright_firefoxdev_profile-qk66Cy -juggler-pipe -silent
  - <launched> pid=19228
  - [pid=19228] <process did exit: exitCode=3221225773, signal=null>
  - [pid=19228] starting temporary directories cleanup
  - [pid=19228] <gracefully close start>
  - [pid=19228] <kill>
  - [pid=19228] <skipped force kill spawnedProcess.killed=false processClosed=true>
  - [pid=19228] finished temporary directories cleanup
  - [pid=19228] <gracefully close end>

```