# Skillora Frontend

This folder contains the standalone Skillora frontend. It is separate from the
React project in `SkillOra-main/` and the older duplicate in `fyp/`.

## Files

- `index.html` - welcome screen, sign-up/login, and main Skillora app shell.
- `dashboard.html` - standalone dashboard/demo page.
- `css/style.css` - styles for `index.html`.
- `css/dashboard.css` - styles extracted from the standalone dashboard.
- `js/content.js` - course content and quiz data for `index.html`.
- `js/app.js` - application behaviour and local-storage state for `index.html`.
- `js/dashboard.js` - behaviour extracted from the standalone dashboard.

## Run

Open `frontend/index.html` in a browser, or use VS Code Live Server. The
standalone dashboard can be opened with `frontend/dashboard.html`.

No build step or package installation is required for this frontend.
