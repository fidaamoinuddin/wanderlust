# Optional developer testing
Use only disposable localhost emulators, never production Firebase.

Run original catalogue check: node tests/destinations.test.mjs
Run model checks: node --test verification/model.test.mjs

Start official Firebase emulators (Java and Firebase CLI required):
```
firebase emulators:start --only auth,firestore --project demo-wanderlust --config firebase.emulator.json
```
Run node verification/firestore-emulator.mjs against a fresh emulator. Restart emulators with empty data for browser testing. Start development app (PowerShell):
```powershell
$env:VITE_WANDERLUST_LOCAL_TEST="true"
npm run dev -- --host 127.0.0.1 --strictPort
```
In the separate test terminal, set CHROMIUM_PATH to local Chromium and run python verification/browser-e2e.py (Python Playwright required). The browser allows localhost only, substitutes a deterministic image for the Unsplash request, and checks the Maps link destination without navigating to it. Stop emulators and remove VITE_WANDERLUST_LOCAL_TEST before regular development. No extra tester installation required to run the shipped build.
