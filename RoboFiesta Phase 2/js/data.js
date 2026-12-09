/*
 * RoboFiesta festival content: the ONE place organizers edit.
 * Source: https://www.robofiesta.in (homepage, event pages, contact page).
 *
 * Any value set to null shows on the site as a clearly marked
 * "TBA" placeholder. Replace null with the confirmed value.
 */
window.RF_DATA = {
  source: 'https://www.robofiesta.in',

  festival: {
    name: 'RoboFiesta',
    edition: "'26",
    presenter: 'RVITM presents',
    subtitle: 'Where Circuits Come Alive',
    description:
      'The annual tech fest of RVITM, Bengaluru. Two days of innovation, competition, ' +
      'workshops and high-voltage ideas for the sharpest student builders.',
    datesLabel: '9 – 10 Dec 2026',
    venue: 'RVITM, JP Nagar, Bengaluru',
    address: 'RVITM, Chaithanya Layout, 8th Phase, JP Nagar, Bengaluru, Karnataka 560076',
    // Opening/closing in IST. Closing time = last listed event end (Day 2, 5:00 PM).
    openingAt: '2026-12-09T09:00:00+05:30',
    closingAt: '2026-12-10T17:00:00+05:30',
    registrationOpen: false,      // robofiesta.in: "Registration is closed", all events sold out
    timingsNote: 'All event timings are tentative and may be changed by the organizers.'
  },

  highlights: [
    { label: '19', sub: 'Arena Challenges', icon: 'bot', color: 'var(--cat-robotics)' },
    { label: '₹1 Lakh+', sub: 'Prize Pool', icon: 'trophy', color: 'var(--cat-quiz)' },
    { label: '2 Days', sub: 'of Innovation', icon: 'chip', color: 'var(--cat-code)' },
    { label: '1500+', sub: 'Participants', icon: 'people', color: 'var(--cat-ai)' }
  ],

  categories: {
    robotics: { label: 'Robotics', color: '--cat-robotics', icon: 'bot' },
    battle:   { label: 'Robot Battle', color: '--cat-battle', icon: 'bot' },
    code:     { label: 'Coding', color: '--cat-code', icon: 'chip' },
    aux:      { label: 'Auxiliary', color: '--cat-quiz', icon: 'trophy' },
    egames:   { label: 'E-Games', color: '--cat-ai', icon: 'game' }
  },

  // day: 1 = 9 Dec, 2 = 10 Dec, null = not confirmed. time: tentative, from robofiesta.in.
  events: [
    { id: 'robo-race', name: 'Robo Race', category: 'robotics', art: 'race',
      description: 'Bring your own robotic car and race against the clock on a track with sharp turns, curves and obstacles.',
      teamSize: null, prize: null, fee: null, day: 1, start: '09:00', end: '13:00' },
    { id: 'robo-sumo', name: 'Robo Sumo', category: 'battle', art: 'sumo',
      description: 'Bring your RC-controlled robot into the ring for a one-on-one showdown. Push your opponent out of the arena to advance through the knockout rounds.',
      teamSize: '1–4 members', prize: '₹6,000', fee: null, day: 1, start: '14:00', end: '16:00' },
    { id: 'waste-drift', name: 'Waste Drift', category: 'robotics', art: 'balloon',
      description: 'Turn the waste materials provided into a balloon-powered car, built on a randomly assigned base, within one hour. Then race one-on-one in knockouts. No motors, no batteries.',
      teamSize: '1–2 members', prize: '₹2,000', fee: '₹100', day: null },
    { id: 'save-the-egg', name: 'Save the Egg', category: 'robotics', art: 'egg',
      description: 'Create a protective structure and put it through a drop test, combining basic engineering with creative problem-solving.',
      teamSize: '1–2 members', prize: '₹2,000', fee: '₹100', day: null },
    { id: 'build-your-web', name: 'Build Your Web', category: 'code', art: 'web',
      description: 'A web development hackathon: pick a problem statement, build and deploy a live site, then demo it to the judges. Coding runs 11:00 AM–3:00 PM, judging from 3:00 PM.',
      teamSize: '1–4 members', prize: '₹5,000', fee: '₹300', day: 1, start: '11:00', end: '17:00' },
    { id: 'code-battle', name: 'Code Battle', category: 'code', art: 'versus',
      description: 'A timed coding contest where choosing the right challenge matters as much as solving it. Problems rise in difficulty; plan your path and score with correct solutions.',
      teamSize: '1–2 members', prize: '₹3,500', fee: '₹100', day: 1, start: '11:00', end: '13:00' },
    { id: 'bug-squash', name: 'Bug Squash', category: 'code', art: 'bug',
      description: 'Three increasingly challenging debugging rounds: syntax errors, logical mistakes and complex bugs. Find the faults, fix the code and beat the clock.',
      teamSize: '1–2 members', prize: '₹3,500', fee: '₹100', day: 1, start: '14:00', end: '16:00' },
    { id: 'ctf', name: 'CTF', category: 'code', art: 'flag',
      description: 'Put your ethical hacking skills to the test in a story-based cybersecurity capture-the-flag challenge.',
      teamSize: null, prize: null, fee: null, day: null },
    { id: 'tech-auction', name: 'Tech Auction', category: 'aux', art: 'auction',
      description: 'Clear a technical quiz, bid for technologies in a live auction, then use your purchases to build a working prototype in three hours.',
      teamSize: null, prize: null, fee: null, day: null },
    { id: 'moneyball', name: 'Moneyball', category: 'aux', art: 'football', alias: 'Football Auction',
      description: 'Step into the role of a football manager: clear the quiz, bid for players, build your squad and choose its formation.',
      teamSize: '2–4 members', prize: '₹6,000', fee: '₹200', day: 2, start: '11:00', end: '16:00' },
    { id: 'ipl-auction', name: 'IPL Auction', category: 'aux', art: 'cricket',
      description: 'Take the auction seat and build your dream cricket squad through smart bidding and careful budget management.',
      teamSize: '1–5 members', prize: '₹5,000', fee: '₹300', day: null },
    { id: 'treasure-hunt', name: 'Treasure Hunt', category: 'aux', art: 'treasure',
      description: 'Follow the clues, crack the riddles and piece together a trail that leads to the hidden treasure.',
      teamSize: '1–3 members', prize: '₹2,500 (₹1,500 + ₹1,000)', fee: '₹100',
      coordinator: 'Jai Swaroop (Senior Coordinator) · 9025271959', day: 2, start: '12:00', end: '17:00' },
    { id: 'chess', name: 'Chess', category: 'egames', art: 'chess',
      description: 'A rapid chess tournament played on Lichess using the campus lab computers.',
      teamSize: null, prize: null, fee: null, day: null },
    { id: 'bgmi', name: 'BGMI', category: 'egames', art: 'zone',
      description: 'Squad up for competitive BGMI matches where survival, eliminations and teamwork all count.',
      teamSize: '1–4 members', prize: '₹4,000', fee: '₹200', day: 2, start: '09:00', end: '16:00' },
    { id: 'valorant', name: 'Valorant', category: 'egames', art: 'crosshair',
      description: 'Competitive Valorant on campus. Full event details are yet to be announced.',
      teamSize: null, prize: null, fee: null, day: 2, start: '09:00', end: '17:00' },
    { id: 'clash-royale', name: 'Clash Royale', category: 'egames', art: 'cards',
      description: 'Build your deck and battle through knockout rounds where card combinations, timing and quick decisions can turn a match around.',
      teamSize: null, prize: null, fee: null, day: 2, start: '11:00', end: '13:00' },
    { id: 'free-fire', name: 'Free Fire', category: 'egames', art: 'squad',
      description: 'Bring your four-player squad into Free Fire battles where quick decisions and coordinated play secure the win.',
      teamSize: '1–4 members', prize: '₹4,000', fee: '₹200', day: null },
    { id: 'fifa', name: 'FIFA', category: 'egames', art: 'pitch',
      description: 'Take to the virtual pitch in an on-campus, one-on-one football tournament played on consoles.',
      teamSize: 'Solo', prize: '₹2,000', fee: '₹50', day: null },
    { id: 'minecraft', name: 'Minecraft', category: 'egames', art: 'pixel',
      description: 'One-on-one Minecraft Java Edition combat, using swords, bows and potions to outplay your opponent.',
      teamSize: null, prize: null, fee: null, day: null }
  ],

  days: [
    { n: 1, label: 'Day 1', date: '2026-12-09', dateLabel: 'Wed, 9 Dec' },
    { n: 2, label: 'Day 2', date: '2026-12-10', dateLabel: 'Thu, 10 Dec' }
  ],

  contact: {
    festEmail: 'robofiesta.rvitm@rvei.edu.in',
    coordinatorPhone: '8957593163',
    collegeEmail: 'info.rvitm@rvei.edu.in',
    collegePhone: '080-35095100',
    officeHours: 'Mon–Fri 09:00–17:00 · Sat 09:00–14:00',
    mapUrl: 'https://maps.app.goo.gl/Z3yGvG7ADymAb24ZA',
    instagram: 'https://instagram.com/robofiesta.rvitm',
    linkedin: 'https://linkedin.com/in/tfc-rvitm',
    organizer: 'Tech Fest Council, RVITM'
  },

  // Registration on this site. Official registration on robofiesta.in is closed;
  // this flow stores registrations on the visitor's device until a database is connected.
  registration: {
    idPrefix: 'RF26',
    note: 'Official registration on robofiesta.in is closed and all events are sold out. ' +
      'This form shows how registration works on this site. Fees are not collected online.'
  },

  sponsors: null,   // none listed on robofiesta.in yet

  placeholderText: 'TBA · not yet published on robofiesta.in'
};
