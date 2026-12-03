# Business Practice (server edition)

Revision game with accounts, private/public profiles, leaderboards, prestige, daily challenge, mock test and "beat a mate" duels.

## Run it
    node server/server.js          # Node 18+, no dependencies. Serves the site and the API on :3100
    PORT=8080 ADMIN_KEY=secret node server/server.js

Env vars: PORT, DATA (data.json path), ORIGIN (comma list, if the site is hosted elsewhere), ADMIN_KEY, MAX_USERS, STATIC.
Site on another host (e.g. GitHub Pages): set `API` in `js/config.js` to your server's `/api` address.

## Leaderboard
Each row shows username, prestige (★ P#), XP title (rank), questions answered, XP and % mastered. Tabs: all-time, this week, today. Private accounts never appear; they see a dashed "hidden" row with the rank they would have.

## New exam
Only `js/questions.js` changes (give it a new `id`). `node check.js` validates it.

## Tests
    node tests/server.test.js
    python3 tests/e2e.py   # needs Playwright; start the server first (see the top of the file)

## Settings
Gear button (top right, and the Me tab): colour themes (Dark default, Light, Warm paper, Ocean, Forest, Rose, High contrast, Match device), text size, reduce motion, reduce blur, easy-read font, colour-blind friendly colours. Stored on the device and, for logged-in players, as ~50 bytes on their account.
