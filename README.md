# RoboFiesta'26 — Official Website

**Where Circuits Come Alive.** A fast, mobile-first, interactive website for RoboFiesta'26, the annual tech fest of RVITM, Bengaluru (9–10 December 2026), built for the **Build Your Web** hackathon.

| | |
|---|---|
| **Live site** | **https://thilakdg45-maker.github.io/-Official-RoboFiesta-Website/** |
| **Desktop / Mobile preview** | https://thilakdg45-maker.github.io/-Official-RoboFiesta-Website/preview.html |
| **Organizer dashboard** | https://thilakdg45-maker.github.io/-Official-RoboFiesta-Website/admin.html (demo mode, no login needed) |
| **Repository** | https://github.com/thilakdg45-maker/-Official-RoboFiesta-Website |
| **Demo video (~2 min)** | https://drive.google.com/file/d/1LrmOPppg1vHHs9ZgKC4GfEANImoUXkX6/view?usp=sharing |
| **Team** | **Tech Titans: B Sreyah, Thilak DG, Manasi Akula** |
---

## 1. Problem statement chosen

**PS2: Official RoboFiesta Website.** Design and build the website for RoboFiesta: a fast, mobile-first site that makes a visitor want to attend and register in under a minute.

Most visitors open the site on a phone from a shared link and want to know **what** is happening, **when**, **where** and **how to sign up**. The site is also the fest's first impression, so it has to look like robotics and feel like RoboFiesta, not like a stock template.

---

## 2. Demo login

**No login is needed to judge the site.**

- The public site needs no account.
- The **organizer dashboard** (`admin.html`) runs in **demo mode** by default. It opens without sign-in and shows the registrations made in your own browser. Register for an event on the main site first, then open the dashboard to see it.
- If the shared Supabase database is connected later (see Section 8), organizers sign in with the organizer account created in Supabase.

---

## 3. How to use the site

1. **Open the home page.** The fest name, dates (9–10 Dec 2026), venue (RVITM, JP Nagar, Bengaluru) and the **Register Now** button are visible straight away, even on a 400 px phone. The status panel shows a live countdown before the fest, *We are live!* during it, and *ended* after.
2. **Meet RF-01, the robot guide.** It powers on, walks in and waves. Its head and eyes follow your pointer. When idle it performs flips and dance moves on its own (back flip, front flip, moonwalk, disco, power pump, shuffle, "the robot", 360 spin). Tap it 5 times quickly for a combo. **Meet RF-01** gives a short guided tour. **Pause animations** turns all motion off.
3. **Explore events.** All 19 official events, each with its own original animated emblem. Search by name, filter by category (Robotics, Robot Battle, Coding, Auxiliary, E-Games) and by day, or reset. Hovering a card tilts it in 3D and RF-01 "scans" it on the hologram panel. Click a card for the detail view: description, team size, prize pool, fee, date and time, venue, coordinator, status, **Register for this event** and **Share**. Every event has a shareable link, e.g. `#event/build-your-web`.
4. **Check Mission Control (schedule).** Day 1 and Day 2 tabs (arrow keys work), a timeline with live **Live now / Upcoming / Done** badges based on real IST time, and a list of events whose time is not yet published.
5. **Register.** Fill in name, email, phone, college, event, team size, team name and teammates. The form checks everything as you go and shows an error summary. Team size follows each event's official limits. On success you get a **Registration ID**, RF-01 celebrates, and a **RoboPass** is generated.
6. **Download the RoboPass.** A digital pass with your name, event, team, time, venue, Registration ID and a **QR code that contains only the Registration ID** (no personal data). Download it as PNG or print it.
7. **Ask RF-01 (FAQ chatbot).** The robot button at the bottom right (or **FAQ** in the menu) opens a chat. Tap a ready-made question and RF-01 types an answer drawn from robofiesta.in, with quick links to call, email or get directions. *What's happening now?* answers from the live schedule.
8. **Contact and live map.** Fest email, coordinator phone, college office and hours, social links, and an interactive map of RVITM with a **Get directions** button.
9. **Themes.** Sun, moon and sparkle icons in the header switch between **Light**, **Inferno** (default) and **Spectrum**. The choice is remembered.
10. **Desktop view / Mobile view.** The buttons next to *Contact* open `preview.html`, which shows the live site in a laptop frame or a phone frame, one at a time.
11. **Organizer dashboard.** The **Dashboard** button (top right) opens `admin.html`: totals, registrations per event, search, event filter, status updates (registered, checked in, cancelled) and **CSV export**.

---

## 4. Requirements checklist (from the problem statement)

### Must have

| Requirement | Where |
|---|---|
| Home page with fest name, dates, venue and a clear Register button | Hero section (`index.html`) |
| Event list with a detail view for each event: rules, team size, prize and contact | Events section and event detail dialog |
| Schedule that shows what runs when, by day | Mission Control (Day 1 / Day 2 tabs) |
| Registration form with validation and a confirmation message | Register section: inline errors, error summary, confirmation with Registration ID |
| Sponsors, contact details and an FAQ | Sponsors section, Contact section with map, RF-01 FAQ chatbot |
| Placeholder content for unknown details, clearly marked | Dashed **TBA** / **Awaiting confirmation** badges, all data in `js/data.js` |

### Quality bar

| Requirement | How |
|---|---|
| Loads fast and reads well on a 400 px phone | No framework or build step; SVG/CSS art instead of images; map loads only when scrolled to; animations pause off screen. Tested at 320–1800 px with no sideways scrolling |
| Fully usable with a keyboard, visible focus, readable contrast | Skip link, real buttons and links, visible gold focus ring, Esc closes dialogs and chat, arrow keys switch schedule tabs, form errors announced to screen readers |
| Distinctive robotics-themed identity with its own colours, type and imagery | Original RF-01 robot, 19 original animated event emblems, Inferno palette (black, orange, red), Exo 2 / Inter / JetBrains Mono |

### Bonus

| Bonus | Status |
|---|---|
| Live countdown to the opening day | Done: counts down, then shows *We are live!* / *ended* |
| Search or filter on the event list | Done: search, category filter, day filter, reset, empty state |
| Dark mode | Done: Inferno and Spectrum dark themes plus Light |
| Registrations saved in a real database and viewable by organizers | Done: Supabase-ready data layer with Row Level Security and an organizer dashboard (runs in demo mode until keys are added) |

### Extra features

RF-01 robot guide with automatic flips and dances, hologram panel, parallax arena and ember particles, 3D card tilt, digital RoboPass with QR code, tap-to-ask chatbot, live venue map, shareable event links, Desktop / Mobile preview page, `prefers-reduced-motion` support and a pause toggle.

---

## 5. Tech stack

| Layer | Choice |
|---|---|
| Front end | HTML, CSS and vanilla JavaScript (no framework, no build step) |
| Graphics and animation | Inline SVG, CSS keyframes, Canvas (ember particles and RoboPass) |
| Fonts | Exo 2, Inter, JetBrains Mono (Google Fonts) |
| QR codes | `js/vendor/qrcode.js`: QR Code generator by Kazuhiko Arase (MIT licence), bundled locally |
| Map | Google Maps embed (lazy-loaded) |
| Database (optional) | Supabase PostgreSQL via its REST API, Supabase Auth for organizers, Row Level Security |
| Hosting | GitHub Pages (static site, free HTTPS) |

---

## 6. Project structure

```
├── index.html            Main website
├── admin.html            Organizer dashboard
├── preview.html          Desktop view / Mobile view preview
├── css/style.css         Design tokens (3 themes), layout, animations
├── js/
│   ├── data.js           ALL fest content: events, schedule, FAQ, contacts (edit here)
│   ├── art.js            Original SVG event emblems and icons
│   ├── main.js           Site behaviour: robot, events, schedule, form, RoboPass, chatbot
│   ├── config.js         Database settings (empty = demo mode)
│   ├── db.js             Data layer: Supabase REST or browser storage
│   ├── admin.js          Dashboard behaviour
│   └── vendor/qrcode.js  Third-party QR encoder (MIT)
├── supabase/schema.sql   Database tables, validation rules, Row Level Security
└── README.md
```

---

## 7. Run locally

- Double-click `index.html`, **or**
- run a local server in the project folder: `npx serve .` and open the printed address.

## 8. Deploy and connect the database

**Deploy (how this site is hosted):**
The site is deployed with **GitHub Pages** at **https://thilakdg45-maker.github.io/-Official-RoboFiesta-Website/**
1. The complete site lives at the top level of the public repository (`index.html`, `admin.html`, `preview.html`, `css/`, `js/`, `supabase/`).
2. Repository **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main`, folder `/ (root)` → Save**.
3. Every push to `main` redeploys automatically within a minute or two.

The `RoboFiesta Phase 1–5` folders in the repository are the snapshots uploaded during the hackathon at each 30-minute milestone; the live site is served from the top-level files.

**Database (optional):**
1. Create a free project at supabase.com.
2. Run `supabase/schema.sql` in the **SQL Editor**. It creates the tables, checks on email, phone, team size and ID format, a one-registration-per-email-per-event rule, and access rules: **the public can only add registrations; only organizers can read or update them.**
3. In **Authentication → Users**, add an organizer, then run:
   `insert into public.organizers (user_id) select id from auth.users where email = 'organizer@example.com';`
4. Copy the **Project URL** and **anon public** key into `js/config.js`. The anon key is meant to be public and is protected by Row Level Security. **Never put the service_role key in the code.**

**No secrets in the repository:** the code contains no passwords, API secrets or tokens. `.gitignore` excludes `.env` files.

---

## 9. Content source and placeholders

All fest facts come from the official site **https://www.robofiesta.in**: organizer, dates, venue, the 19 events, descriptions, team sizes, prize pools, fees, timings, contacts and accommodation status.

- Timings are **tentative**, as the official site states.
- Details the organizers have not published (some prizes, fees and team sizes, rules, eligibility, sponsors) are shown as dashed **TBA** or **Awaiting confirmation** badges. Organizers can fill them in by editing `js/data.js`.
- Official registration on robofiesta.in is **closed** (all events sold out). The site's registration form shows how registration works and says so clearly. Fees are not collected online.

---

## 10. Original design and credits

- The RoboFiesta logo mark, the RF-01 robot, all 19 event emblems, the RoboPass and every layout on this site are **original work made during the hackathon**. No other organization's logo, characters or game artwork is used.
- Third-party code: `js/vendor/qrcode.js` (QR Code generator, © Kazuhiko Arase, MIT licence).
- "QR Code" is a registered trademark of DENSO WAVE INCORPORATED.
