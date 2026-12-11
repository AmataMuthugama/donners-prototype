# DONNERS · Round 2 prototype (Team Ennexus, NEXUS 2026 UI/UX)

From surplus to a meal that arrives. A mobile-first web app where donors, volunteers, community kitchens,
recipients and a coordinator share one data store, so an action in one role really changes the others.

**Live link:** _(added after GitHub Pages is on)_ · No login. **All data is fictional sample data. AI is simulated with rules + sample data.**

## Run it on your computer
```
npm install
npm run dev        # opens http://localhost:5173
npm run build      # makes the dist/ folder for GitHub Pages
```

## Folders
| Folder | What | Owner |
|---|---|---|
| `src/core/` | Shared store (spec API: `DB.get/update/on/reset/log/setOffline`), sample data, language strings, kitchen/recipient actions | Member 04 (started by Member 02) |
| `src/styles/` | Design tokens (light + dark) and components, from Member 03's design system | Member 03 / 04 |
| `src/components/` | Top bar, hero, sheets, toasts, offline banner, demo controls | shared |
| `src/pages/kitchen/` | K1–K5 + K4.2 | Member 02 |
| `src/pages/recipient/` | R1–R5 | Member 02 |
| `public/volunteer/` | Member 03's plain-HTML volunteer pages can live here unchanged (they share the same `localStorage` store) | Member 03 |
| `docs/` | Copy of the language strings table | Member 02 |

## Languages
Edit `docs/i18n_strings.md`, then run `python3 scripts/strings_to_json.py docs/i18n_strings.md src/core/strings.json`.
Sinhala and Tamil are drafts until a fluent speaker checks them.

## Declared tools and assets
React, Vite, React Router (MIT) · Lucide icons via lucide-react (ISC) · Inter, Noto Sans Sinhala, Noto Sans Tamil (SIL OFL) ·
DONNERS logo by the team · Claude (Anthropic) used to help write code and text; the team reviewed and can explain every part.
