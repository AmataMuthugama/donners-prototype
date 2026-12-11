# Working together in this repo (Team Ennexus)

## 1. Only edit your own folders

| Member | Your folders | Screens |
|---|---|---|
| 01 · Donor + start screen | `src/pages/donor/`, `src/pages/start/` | S0, D1–D8 |
| 02 · Kitchen + Recipient | `src/pages/kitchen/`, `src/pages/recipient/`, `docs/i18n_strings.md` | K1–K5, K4.2, R1–R5 |
| 03 · Volunteer + Gamification | `src/pages/volunteer/` (React) or `public/volunteer/` (plain HTML) | V1–V8, G1 |
| 04 · Coordinator + logic | `src/pages/coordinator/`, `src/core/` | C1–C6, store, rules, match, ladder, game |

- Name files by screen ID (`D2ListItems.jsx`, `C3Match.jsx`), so names never clash.
- Add your routes in **your own** `index.jsx`. You do not need to touch `src/App.jsx`.
- Shared files (`src/core/`, `src/components/`, `src/styles/`): ask the owner first (core = Member 04, styles = Member 03, Shell components = Member 02). Small fixes are fine; say so in the team chat.
- New text for the language table: add rows to `docs/i18n_strings.md` with your own key prefix (`d.`, `v.`, `c.`), then run `python3 scripts/strings_to_json.py docs/i18n_strings.md src/core/strings.json`.

## 2. Every time you work

```
git pull                 # 1. get everyone's latest work FIRST
npm install              # 2. only if package.json changed
npm run dev              # 3. work and test at http://localhost:5173
git add -A
git commit -m "D2: item list with repeat last donation"
git pull                 # 4. pull again just before pushing
git push                 # 5. the live link updates in about 2 minutes
```

- Never use `git push --force` once others are pushing. It deletes their work.
- If `git pull` says **CONFLICT**: open the file, keep both people's lines, delete the `<<<<<<<`, `=======`, `>>>>>>>` markers, then `git add -A`, `git commit`, `git push`. If unsure, ask in the team chat before pushing.
- Run `npm run build` before pushing. If it fails, fix it first, so the live link never breaks.

## 3. Check before Test 2
Run `donners/accessibility_checklist.md` on your pages and send the results to Member 02.
