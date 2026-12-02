# Exam Drill

A static, server-free revision game. Quiz rounds, spaced repetition (weak questions come back more often), XP and ranks, daily challenge, timed blitz, nightmare mode, badges, hints and a notes page.

**Current exam:** Unit 6/12 – Principles of Management (Stone Stylists Ltd)

## Put it on GitHub Pages
1. Create a repository and upload everything in this folder (keep the `css` and `js` folders).
2. Repository **Settings → Pages → Deploy from a branch → `main` / root**.
3. Open `https://YOURNAME.github.io/REPO/`.

No server, no build step, no accounts. Progress is saved in the browser (`localStorage`); use **Backup / restore** in the menu to move it between devices.

## New exam
Only `js/questions.js` changes. Replace it, give the exam a new `id` (progress is stored per id, so a new exam starts fresh) and re-upload. Optional: `node check.js` checks the questions before you upload.
