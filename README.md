# PharmCalc

Clinical calculators for pharmacists and nurses, served as a static site by GitHub Pages
at https://pharmcalc26.github.io/

- `index.html` — the application. A disclaimer must be accepted before the calculators appear.
- `app.js` — calculator definitions and UI (kept out of the HTML so the page needs no `script-src 'unsafe-inline'`).
- `pi-auth.js` — Pi Network sign-in. The browser exchanges the Pi access token with App Studio and
  trusts only the identity App Studio returns.
- `pi-app-validation.txt` — Pi App Studio domain-validation token, served at the site root.

**This tool is for educational use by healthcare professionals and is not a substitute for
clinical judgment. Verify every result against current labeling and local protocol.**
