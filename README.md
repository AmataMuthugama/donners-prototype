# DONNERS · Round 2 prototype

Team Ennexus · NEXUS 2026 UI/UX, Round 2 "Develop: Build & Test"

DONNERS moves safe surplus food from restaurants to community kitchens, and from there privately to families. Five portals (donor, coordinator, volunteer, kitchen, recipient) share one data store, so an action in one portal really changes the others.

## Open the prototype

**Live link: https://amatamuthugama.github.io/donners-prototype/**

- **No login, no install.** Opens in any browser on a phone or a laptop.
- **All names, places and numbers are fictional sample data.** The Rescue Match and other "AI" are **simulated**: fixed rules plus a weighted score on sample data, labelled on every screen.
- Best viewed at phone width (360–430 px). On a laptop, the Story guide sits beside the app.

## Follow one donation (about 5 minutes)

The **Story guide** (side panel on a laptop, the ⓘ button on a phone) lists the 9 steps and ticks each one off as it really happens.

1. Press **Reset demo** on the start page.
2. **Donor** (Lotus Family Restaurant): Repeat last donation → add today's times and 62 °C, tick "I measured it" → submit. The food check runs.
3. **Coordinator**: Review DN-0142 → Mark eligible → **Rescue Match** shows the filters, scores and reason → Approve.
4. **Volunteer**: Sachini declines (no penalty) → "Continue on Ashan's phone" → Ashan accepts.
5. **Kitchen** (Hope Community Kitchen): accept the offer → handover code 4729.
6. **Volunteer**: Ashan ticks the pickup checklist and types 4729.
7. **Kitchen**: receipt check (accept 25 rice and curry, 18 of 20 bread rolls, reject 2 with a reason) → text the families on the kitchen's list.
8. **Recipient, basic phone**: reply 1, then 2 → private pickup code 58. No name needed.
9. **Impact**: the donor sees 43 items confirmed, Ashan gets +10 points, the community mission moves.

**When things go wrong:** an unsafe listing is blocked with what to do instead (E1); "Skip 10 min" three times on the coordinator's Dispatch ladder shows the "nobody accepts" alert (E4); turn on airplane mode during the kitchen's receipt check to see offline saving and sync (E6).

## Demo tips

- **Language:** EN / සිං / தமி in the top bar of every screen. Sinhala and Tamil are drafts until checked by a fluent speaker. Coordinator screens are English only.
- **Light / dark:** the sun or moon button in the top bar.
- **Show demo controls** (start page) has one-tap set-ups used in usability testing, "Skip 10 min" and an offline switch.
- Data is kept in this browser only. Each device runs its own demo. If times look wrong, press **Reset demo**.

## Screens

| Portal | Screens | Built by |
|---|---|---|
| Start page | S0, Story guide | Member 01 |
| Donor | D1–D8 + food check rules (`src/core/rules.js`) | Member 01 |
| Coordinator | C1–C6 + Rescue Match (`src/core/match.js`, `src/core/ladder.js`) | Member 04 |
| Volunteer + gamification | V1–V8, G1 Community missions | Member 03 |
| Kitchen | K1–K5, K4.2 share, Today | Member 02 |
| Recipient | R1 SMS (basic phone), R0, R2–R5 smartphone portal (no name, no login) | Member 02 |

## Run it on your computer

```
npm install
npm run dev        # opens http://localhost:5173
npm run build      # builds dist/ for GitHub Pages
```

Language strings: edit `docs/i18n_strings.md`, then run `python3 scripts/strings_to_json.py docs/i18n_strings.md src/core/strings.json`.

## Declared tools, assets and AI use

- **Code:** React, React DOM, React Router, Vite (MIT licence); oxlint (MIT).
- **Icons:** Lucide via lucide-react (ISC licence).
- **Fonts:** Inter, Noto Sans Sinhala, Noto Sans Tamil, from Google Fonts (SIL Open Font Licence).
- **Design:** Figma (design system and screens); DONNERS logo made by the team.
- **Testing:** axe-core (accessibility checks) and Playwright (automated walkthroughs).
- **Hosting:** GitHub Pages.
- **AI:** Claude (Anthropic) was used to help write code, text and translation drafts, and to run automated checks. The team reviewed the work and can explain every part.

## Privacy

No real personal data. Recipients never give a name; kitchens see pickup codes only. Usability testers gave consent and are recorded by code only.
