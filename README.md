# PharmCalc

Clinical calculators for pharmacists and nurses, served as a static site by GitHub Pages
at https://pharmcalc26.github.io/ and listed as a Pi Network Mainnet app.

- `index.html` — the application. A disclaimer must be accepted before the calculators appear.
- `app.js` — calculator definitions and UI (kept out of the HTML so the page needs no `script-src 'unsafe-inline'`).
  Tabs: Clinical, Anticoagulation, IV Fluids & Infusions, Electrolytes, Risk Scores, Insulin,
  Drug Conversions, Pediatrics and Neonatal. Each calculator lists its references.
- `pi-auth.js` — optional Pi Network sign-in. `SANDBOX` at the top is `false` for Mainnet.
  The username is confirmed with Pi's `/v2/me` endpoint; nothing in the app depends on it.
- `privacy.html` — privacy policy and terms of use (use its URL in the Developer Portal).
- `validation-key.txt` — Pi Developer Portal domain-validation key, served at the site root.
  Each Developer Portal app has its own key: replace this file with the Mainnet app's key.
- `pi-app-validation.txt` — Pi App Studio domain-validation token from the earlier App Studio app.

## Launching on Pi Mainnet

1. Complete KYC on the developer account.
2. In the Pi Developer Portal (in the Pi Browser, `develop.pi`), create a new app and choose
   **Pi Mainnet**. A Testnet app cannot be switched to Mainnet.
3. App URL: `https://pharmcalc26.github.io`. A URL can be verified by only one Developer Portal
   app, so first move or delete the Testnet app that holds it.
4. Copy the Mainnet app's validation key into `validation-key.txt`, merge to `main`, wait for
   GitHub Pages to publish, then press Verify in the portal.
5. Privacy policy / terms URL: `https://pharmcalc26.github.io/privacy.html`.
6. Finish the portal checklist (app wallet only if the app ever takes payments) and submit for listing.

**This tool is for educational use by healthcare professionals and is not a substitute for
clinical judgment. Verify every result against current labeling and local protocol.**
