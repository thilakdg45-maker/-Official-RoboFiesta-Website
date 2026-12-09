# RoboFiesta Website — System Architecture

Problem statement: **PS2, Official RoboFiesta Website** (Build Your Web hackathon).
Goal: a fast, mobile-first site where a visitor sees what, when and where, and registers in under a minute.

## 1. High-level overview

```mermaid
flowchart LR
  V[Visitor on phone / laptop] -->|HTTPS| H[Static host: Vercel / Netlify]
  H --> P[index.html + CSS + JS]
  P --> D[js/data.js<br/>festival, events, schedule, FAQ]
  P --> R[RF-01 robot + UI interactions]
  P -->|Register form| API[Supabase REST API<br/>insert-only for public]
  API --> DB[(Supabase Postgres<br/>registrations)]
  O[Organizer] -->|login| A[Admin view]
  A -->|read via auth| DB
```

## 2. Tech stack

| Layer | Choice | Why |
|---|---|---|
| Front end | HTML, CSS, vanilla JavaScript | No build step, very fast load, easy to deploy |
| Fonts | Exo 2, Inter, JetBrains Mono (Google Fonts) | Display, body and technical labels |
| Graphics | Original inline SVG (robot RF-01, event art), canvas particles | Lightweight, no 3D downloads |
| Data | `js/data.js` config file | Organizers edit one file; `null` shows as a TBA placeholder |
| Database (bonus) | Supabase Postgres | Real stored registrations viewable by organizers |
| Hosting | Vercel or Netlify | Free HTTPS, auto-deploy on every push |

## 3. Folder structure

```
robofiesta/
├── index.html          # single page: hero, events, schedule, register, sponsors, FAQ, contact
├── css/
│   └── style.css       # design tokens (3 themes), layout, animations
├── js/
│   ├── data.js         # all festival content (single source of truth)
│   ├── art.js          # SVG illustrations and icons
│   └── main.js         # nav, theme, countdown, robot, events, dialogs, form
├── ARCHITECTURE.md
└── README.md
```

## 4. Page sections

1. **Header**: logo, section links, theme switch (Light / Inferno / Spectrum), Register button, mobile menu.
2. **Hero**: fest name, dates, venue, Register Now, interactive robot RF-01, hologram panel, live countdown.
3. **Events**: cards with category colours, search and filter, detail dialog (rules, team size, prize, contact), shareable links `#event/<id>`.
4. **Schedule**: day-wise tabs and timeline.
5. **Registration**: validated form, confirmation message and RoboPass.
6. **Sponsors, FAQ, Contact**: with clearly marked placeholders where details are not confirmed.

## 5. Data flow

- On load, `main.js` reads `RF_DATA` from `data.js` and renders facts, events and the schedule.
- Missing values (`null`) render as a dashed **TBA** badge, so nothing is invented.
- Countdown runs only when `openingAt` is set; otherwise it shows "Opening date to be announced".
- Registration: client-side validation, then insert into Supabase `registrations` table. The success message shows only after the insert succeeds.

## 6. Database (registrations)

| Column | Type | Notes |
|---|---|---|
| id | uuid | primary key |
| registration_code | text | unique, shown on RoboPass |
| event_id | text | event slug |
| name, email, phone, college | text | required |
| team_name | text | optional |
| team_size | int | validated against event rules |
| created_at | timestamptz | default now() |

Security: Row Level Security allows the public to **insert only**; only signed-in organizers can **read**. Only the public anon key is used in the browser, never the service key.

## 7. Interactivity

- RF-01 robot: power-on, walk-in, idle breathing, head and eye tracking, wave on click, pointing, celebration, sleep after inactivity, 5-click dance.
- Hologram panel reacts to hovered events; accent colour changes by event category.
- 3D tilt and glare on event cards, parallax arena background, ember particles, scroll reveals.

## 8. Accessibility and performance

- Semantic HTML, skip link, keyboard-usable menu, dialog and form, visible focus, readable contrast.
- Respects `prefers-reduced-motion` plus an on-page "Pause animations" toggle.
- Animations pause when off screen; no heavy libraries; works at 400 px width.

## 9. Build plan (commit every 30 minutes)

| Time | Milestone |
|---|---|
| 12:00 | Project setup and architecture |
| 12:30 | Cinematic hero, robot RF-01, countdown, themes |
| 13:00 | Event cards, detail dialog, search and filter |
| 13:30 | Day-wise schedule |
| 14:00 | Registration form with validation and confirmation |
| 14:30 | Sponsors, FAQ, contact, RoboPass, Supabase storage |
| 15:00 | Final fixes, deploy check, README and demo video |
