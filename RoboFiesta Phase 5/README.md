# RoboFiesta — Official Website (Build Your Web, PS2)

A fast, mobile-first website for **RoboFiesta, the robotics festival**: what's on, when, where, and a sign-up you can finish in under a minute.

## Problem statement
PS2: Official RoboFiesta Website (Build Your Web hackathon, RoboFiesta).

## Tech stack
- Plain HTML, CSS and JavaScript (no build step, so it loads fast and deploys anywhere)
- Original SVG robot mascot **RF-01** and event illustrations, canvas ember particles
- Google Fonts: Exo 2, Inter, JetBrains Mono
- Hosting: Vercel / Netlify (static)

## Content source
All fest facts (RoboFiesta'26 by RVITM, 9–10 Dec 2026, 19 events, prizes, fees, team sizes, contacts) come from the official site https://www.robofiesta.in. Timings are tentative, as the official site states. Anything not published there shows as a TBA badge.

## Editing festival details
All festival content lives in `js/data.js`. Anything set to `null` shows on the site as a dashed **TBA** placeholder. Replace it with the confirmed value.

## Run locally
Open `index.html` in a browser, or run `npx serve .` in this folder.

## Features so far
- Cinematic arena hero: parallax layers, animated floor grid, light streaks, ember particles
- RF-01 robot: power-on, walk-in, idle, head/eye tracking, wave, point, celebrate, sleep after 25 s idle
- RF-01 move set: back flip, front flip, moonwalk, disco point, power pump, shuffle, "the robot" and 360 spin. Performs a random move automatically every ~9 s while visible, on-demand buttons under the robot, and a combo on 5 quick taps
- "Meet RF-01" guided tour; hologram panel scans whichever event you hover
- Live fest clock: counts down to opening, shows "We are live!" during the fest and "ended" after
- 19 official events with live search, category and day filters, reset and empty state
- Mission Control schedule: day tabs (arrow-key navigation), timeline with Live now / Upcoming / Done based on real IST time
- Contact section with email, phone, office hours, venue and directions, socials, plus a live embedded map of RVITM (dark-styled in dark themes, lazy-loaded)
- `preview.html`: the live site shown side by side in a desktop frame (1440 × 900) and a phone frame (390 × 844)
- Highlight chips and illustrated event cards with 3D tilt, glare and category colours
- Event detail dialog with shareable links (`#event/<id>`), Web Share / copy link
- Three themes (Light, Inferno, Spectrum), saved locally
- Keyboard accessible, visible focus, respects `prefers-reduced-motion`, plus a pause toggle

- Registration form: inline validation (name, email, Indian mobile, college, team size per event rules, teammates), error summary, duplicate detection, double-submit guard, loading state, preselects the event from its detail view, confirmation with unique Registration ID and robot celebration
- 19 original animated event emblems (SVG + CSS), drawn for this site: no third-party logos or game artwork
- Digital RoboPass: generated in the browser (canvas) after registration with name, event, team, time, venue, registration ID and a QR code that holds only the ID; download as PNG or print
- "Ask RF-01" mini chatbot (the FAQ): floating robot button opens a chat; tap a ready-made question and RF-01 types an answer drawn from robofiesta.in, with quick links (call, email, directions). "What's happening now?" answers live from the real IST time. Keyboard accessible, Esc to close, answers announced to screen readers
- Registrations saved through a data layer (`js/db.js`): Supabase PostgreSQL when configured, otherwise demo mode in the browser. The success screen only appears after the save succeeds; duplicates are rejected by the database's unique constraint as well as in the form
- Organizer dashboard (`admin.html`): sign-in, totals (registrations, participants, team entries, today), registrations per event, search, event filter, status updates (registered, checked in, cancelled) and CSV export (protected against spreadsheet formula injection)

## Organizer dashboard
Open `admin.html` (linked in the footer as "Organizer dashboard").
- **Demo mode** (no keys in `js/config.js`): shows registrations made in this browser, no sign-in needed.
- **Database mode**: organizers sign in with their Supabase account; the public can never read registrations.

## Connecting the real database (Supabase)
1. Create a free project at https://supabase.com.
2. In **SQL Editor**, run `supabase/schema.sql`. It creates the `registrations` and `organizers` tables, server-side validation (checks on email, phone, team size, ID format), a unique (email, event) rule and Row Level Security: the public may only insert; only organizers may read or update.
3. In **Authentication > Users**, add an organizer user (email + password), then in SQL Editor run:
   `insert into public.organizers (user_id) select id from auth.users where email = 'organizer@example.com';`
4. In **Project Settings > API**, copy the Project URL and the **anon public** key into `js/config.js`. Never use the service_role key in the browser.
5. Push and deploy. The registration form and dashboard switch to the database automatically.

## Third-party code
- `js/vendor/qrcode.js`: QR Code generator by Kazuhiko Arase (MIT licence), bundled for the browser so the RoboPass works offline.

See [ARCHITECTURE.md](ARCHITECTURE.md) for the system design.
