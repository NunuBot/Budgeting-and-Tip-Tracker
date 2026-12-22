# Budgeting and Tip Tracker (PWA)

Installable Progressive Web App for envelope budgeting, Safe-to-Spend tracking, proportional Waterfall Auto-Fund, and variable-income tip & shift tracking.

## Deploy to GitHub Pages

1. Create a new GitHub repository (for example, `budgeting-tip-tracker`).
2. Upload all files from this folder (`index.html`, `manifest.json`, `sw.js`, `.nojekyll`, `README.md`, and the `icons/` folder) to the root of your repository.
3. In your repository, go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select **main** and **/ (root)**, then click **Save**.
5. After ~1 minute, open your live URL (`https://<your-username>.github.io/<your-repo>/`).

## Install on Your Phone

- **Android (Chrome):** Open your GitHub Pages URL and tap the **Install** button in the top bar (or Chrome menu `⋮` → **Install app**).
- **iPhone / iPad (Safari):** Open your GitHub Pages URL, tap **Share**, then tap **Add to Home Screen**.

## Files Included

- `index.html` — Complete web app with PWA metadata, dynamic theme-color sync, install button, and service worker registration
- `manifest.json` — Web App Manifest configured with relative paths for GitHub Pages
- `sw.js` — Offline caching service worker
- `icons/` — `192x192`, `512x512`, and maskable `512x512` PNG app icons
- `.nojekyll` — Ensures GitHub Pages serves all files cleanly
