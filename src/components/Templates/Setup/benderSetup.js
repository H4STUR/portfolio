const BenderSetup = {
  projectName: 'Bender',
  publisher: 'Lucas Majerski',
  version: '2.0',
  tagline: 'Party games for the web. Card decks, a live bar-crawl map, and AI keeping the content fresh.',
  banner: 'bender_home_raw.jpg',

  about:
    'Bender is a free, browser-based party game platform for groups - no ads, no paywalls, no sign-up. Never Have I Ever, Truth or Dare and Pub Quiz run on a card-flip UI built for phones being passed around a table, and The World\'s End turns a night out into a bar crawl plotted on a live map of real pubs.\n\n' +
    'Full-stack solo project: a React + TypeScript frontend on bender-app.eu talking to a separate Laravel 13 API on api.bender-app.eu. The API serves every card, venue and setting, and its admin panel lets staff moderate content, flip games on and off and review reports without a redeploy.\n\n' +
    'Behind the scenes, AI keeps the decks clean: every new card is turned into a vector embedding and compared against the whole live deck, so near-duplicates phrased differently are caught before they go live. In late 2026 the whole frontend was redesigned into a new black / white / lime theme, and it gained optional accounts, Stripe donations and sound effects.',

  highlights: [
    { number: '4', label: 'Live games, incl. a map crawl' },
    { number: '1,100+', label: 'Cards across the decks' },
    { number: 'AI', label: 'Semantic duplicate detection' },
    { number: '0', label: 'Ads, paywalls or forced sign-ups' },
  ],

  features: [
    {
      name: 'AI-powered similar-content detection',
      description:
        'A tiered pipeline stops the decks filling up with the same question reworded. Hash matching catches exact copies, trigram similarity catches close textual variants, and pgvector embedding search (768-dim vectors from a local Ollama model, the same stack as Agares SaaS) catches cards that mean the same thing in different words. ' +
        'Above 0.92 similarity a submission is auto-rejected, 0.80–0.92 is flagged for review with the matching card quoted, and below that it passes. A per-game "Similar" tab in the admin panel clusters lookalike cards already in the deck for one-click cleanup.',
    },
    {
      name: "The World's End - bar crawl on a live map",
      description:
        'Pick how many pubs you can survive, then use your location or drop a pin. The API builds a compact, walkable crawl from a live pool of real venues (opening hours, closed-bar filtering, partner weighting) and the frontend draws it on a custom dark MapLibre map with numbered stops, leg distances and an ETA. Every crawl is seeded, so the same seed replays the identical route.',
    },
    {
      name: 'Card games built for taps',
      description:
        'Never Have I Ever, Truth or Dare and Pub Quiz share one card-flip engine: the incoming face is pre-loaded before a 600ms flip, and a useRef-managed deck stops rapid double-taps from skipping or duplicating cards. Spiciness slider, category filters, weighted penalty icons and a no-repeat deck per game.',
    },
    {
      name: 'New 08b "Strobe" theme',
      description:
        'A full visual redesign: black, white and one lime, Anton + Rubik type. Styling moved out of components into swappable themes with a one-line switch, so the old look can come back and seasonal variants can sit on top. Includes a spin-the-bottle loading screen and a responsive pass from 320px phones to 1920px desktops.',
    },
    {
      name: 'Server-side control, fail-open',
      description:
        'Maintenance mode and per-game kill-switches live in the API settings. A disabled game simply disappears from the home grid and its route redirects home. Missing or failed settings never hide a game, so a new release can\'t vanish by accident.',
    },
    {
      name: 'Optional accounts + Stripe donations',
      description:
        'Every game works without an account. Signing in with email or Google (Laravel Sanctum tokens) syncs settings across devices. The Donate page runs on Stripe Checkout with multiple currencies and a Wall of Legends for supporters who want their name shown.',
    },
    {
      name: 'SEO-first, age-gated play',
      description:
        'Prerendered landing pages with per-page head tags bypass the 18+ gate so search engines can index them; the play routes sit behind it. A consent-first cookie banner means Google Analytics loads only after an explicit OK.',
    },
    {
      name: 'Moderation without redeploys',
      description:
        'Every card has a report button; reports are deduplicated server-side and surface in the admin panel next to the pending-submission queue. Role-based access (owner > admin > moderator > viewer) controls who can edit what.',
    },
  ],

  techStack: [
    { name: 'React 18 + TypeScript', reason: 'Type safety on a UI with branching state per game.' },
    { name: 'Vite (SWC)', reason: 'Sub-second HMR, lazy-loaded game chunks and prerendered SEO pages.' },
    { name: 'MapLibre GL', reason: "Open-source map renderer for The World's End with a custom dark style. No per-load billing." },
    { name: 'Swappable CSS themes', reason: 'Plain CSS + design tokens per theme folder replace styled-components. Class names are the contract.' },
    { name: 'Laravel 13 + PHP 8.4', reason: 'Content API, crawl builder, accounts, payments and the admin panel in one app.' },
    { name: 'PostgreSQL + pgvector', reason: 'Migrated from MySQL in production. pgvector + pg_trgm power the similar-content detection.' },
    { name: 'Ollama embeddings', reason: 'Local embedding model, so no per-call AI costs. The provider sits behind an interface, ready for OpenAI if needed.' },
    { name: 'Stripe Checkout', reason: 'Guest-friendly donations, with a schema ready for paywalls or subscriptions later.' },
    { name: 'Laravel Sanctum + Google', reason: 'Optional app-user accounts, separate from staff logins.' },
    { name: 'Spatie Permissions', reason: 'Role hierarchy on the admin panel so moderators can edit content without root.' },
  ],

  screenshots: [
    { file: 'bender_home_raw.jpg', caption: "Home - the new 08b Strobe theme. The World's End headlines, card games below. Kill-switched games simply don't appear." },
    { file: 'bender_worldsend_raw.jpg', caption: "The World's End - a 5-pub crawl through Wrocław's old town: road-following route, numbered stops, distance and ETA." },
    { file: 'bender_nhie_raw.jpg', caption: 'Never Have I Ever - a drawn card with its category and penalty level, from a 375-card deck.' },
    { file: 'bender_tod_raw.jpg', caption: 'Truth or Dare - two decks side by side, Truth drawn, Dare waiting for a tap.' },
    { file: 'bender_quiz_raw.jpg', caption: 'Pub Quiz - tap for the question, tap again for the answer. 650+ questions across categories.' },
    { file: 'bender_landing_raw.jpg', caption: 'SEO landing page - prerendered and outside the age gate so search engines can index it.' },
    { file: 'bender_agegate_raw.jpg', caption: '18+ gate in front of every play route, with links to the Terms and Privacy Policy.' },
    { file: 'bender_donate_raw.jpg', caption: 'Donate - Stripe Checkout in five currencies, with a Wall of Legends tab for supporters.' },
    { file: 'bender_profile_raw.jpg', caption: 'Profile - optional accounts with email or Google sign-in. Never required to play.' },
    { file: 'bender_admin_raw.jpg', caption: 'Bender Admin - Laravel dashboard with question counts per game mode.' },
    { file: 'bender_admin_questions_raw.jpg', caption: 'Question manager - add, search, categorise and set spiciness on any card. New submissions are checked for similar cards first.' },
  ],

  links: {
    demo: { label: 'Play it live at bender-app.eu', url: 'https://bender-app.eu/' },
    repo: null,
  },
};

export default BenderSetup;
