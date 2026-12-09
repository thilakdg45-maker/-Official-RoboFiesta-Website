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
- RF-01 robot: power-on, walk-in, idle, head/eye tracking, wave, point, celebrate, sleep after 25 s idle, 5-click dance
- "Meet RF-01" guided tour; hologram panel scans whichever event you hover
- Live fest clock: counts down to opening, shows "We are live!" during the fest and "ended" after
- 19 official events with live search, category and day filters, reset and empty state
- Mission Control schedule: day tabs (arrow-key navigation), timeline with Live now / Upcoming / Done based on real IST time
- Contact section with email, phone, office hours, venue and directions, socials
- Highlight chips and illustrated event cards with 3D tilt, glare and category colours
- Event detail dialog with shareable links (`#event/<id>`), Web Share / copy link
- Three themes (Light, Inferno, Spectrum), saved locally
- Keyboard accessible, visible focus, respects `prefers-reduced-motion`, plus a pause toggle

- Registration form: inline validation (name, email, Indian mobile, college, team size per event rules, teammates), error summary, duplicate detection, double-submit guard, loading state, preselects the event from its detail view, confirmation with unique Registration ID and robot celebration
- 19 original animated event emblems (SVG + CSS), drawn for this site: no third-party logos or game artwork
- Digital RoboPass: generated in the browser (canvas) after registration with name, event, team, time, venue, registration ID and a QR code that holds only the ID; download as PNG or print
- "Ask RF-01" mini chatbot (the FAQ): floating robot button opens a chat; tap a ready-made question and RF-01 types an answer drawn from robofiesta.in, with quick links (call, email, directions). "What's happening now?" answers live from the real IST time. Keyboard accessible, Esc to close, answers announced to screen readers

## Third-party code
- `js/vendor/qrcode.js`: QR Code generator by Kazuhiko Arase (MIT licence), bundled for the browser so the RoboPass works offline.

See [ARCHITECTURE.md](ARCHITECTURE.md) for the system design.
