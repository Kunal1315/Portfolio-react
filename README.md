# Kunal Shirke — React Portfolio

A responsive single-page portfolio built with React, Vite, CSS, and Lucide icons.

## Requirements
- Node.js 18 or newer
- npm

## Run locally

Open a terminal in this folder and run:

```bash
npm install
npm run dev
```

Open the localhost address printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Personalize before publishing

1. In `src/sections/Home.jsx` and `src/sections/Contact.jsx`, replace the LinkedIn homepage URL with your actual LinkedIn profile URL.
2. In `src/data.js`, add your real GitHub and live demo URLs for each project (`code` and `demo`).
3. Verify your degree details, internship description, and skills.
4. Confirm the public email address in `src/sections/Contact.jsx`.

## If installation fails

Check that your internet connection is working, then run:

```bash
npm cache clean --force
npm install
```

Do not run `npm run dev` until `npm install` completes successfully.
