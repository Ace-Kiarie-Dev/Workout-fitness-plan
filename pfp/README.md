# 🥊 Peter's Fit Plan

**12-Week Fat Loss Training & Diet Plan**

> 5'10" · 102kg · 3 Days/Week · Nairobi, KE

---

## Stack

| Layer    | Tech                          |
|----------|-------------------------------|
| Frontend | Vanilla HTML / CSS / JS       |
| Storage  | localStorage (browser)        |
| Fonts    | Google Fonts (CDN)            |
| Deploy   | Netlify / any static host     |

---

## Folder Structure

```
peters-fit-plan/
├── index.html              ← Entry point
├── css/
│   ├── variables.css       ← Design tokens (colors, fonts, spacing)
│   ├── base.css            ← Reset + global styles
│   └── components.css      ← All UI components
├── js/
│   ├── app.js              ← Entry point (init)
│   ├── nav.js              ← Tab navigation module
│   └── tracker.js          ← Tracker + measurements module
├── config/
│   └── config.js           ← App config (user data, week days)
├── services/
│   └── storage.js          ← localStorage abstraction (swap for API here)
└── assets/
    ├── fonts/
    ├── icons/
    └── images/
```

---

## Running Locally

Because the JS uses ES modules (`type="module"`), open via a local server — not by double-clicking the HTML file:

```bash
# Option 1 — VS Code Live Server (recommended)
# Right-click index.html → Open with Live Server

# Option 2 — Python
python -m http.server 3000

# Option 3 — Node
npx serve .
```

Then open `http://localhost:3000`

---

## Deploying to Netlify

1. Drag the `peters-fit-plan/` folder into [netlify.com/drop](https://app.netlify.com/drop)
2. Done — it's live instantly

Or connect your GitHub repo for automatic deploys.

---

## Upgrading to Full-Stack Later

The `services/storage.js` file is the only thing that needs to change when you add a backend. Swap `localStorage` calls for `fetch()` calls to your API. Zero changes needed in the UI or tracker logic.

---

## Features

- ✅ 3-day workout plan with boxing finishers
- ✅ 5-meal Kenyan diet plan with macros
- ✅ Color-coded food guide (proteins / carbs / veg / avoid)
- ✅ 12-week session tracker with progress bars
- ✅ Body measurement log (persisted in browser)
- ✅ Mobile responsive
- ✅ Works offline after first load

---

*Built by Nesture-X for Peter Kamande · April 2026*
