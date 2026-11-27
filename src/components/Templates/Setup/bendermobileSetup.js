const BenderMobileSetup = {
  projectName: 'Bender Mobile',
  publisher: 'Lucas Majerski',
  version: '1.0',
  tagline: 'The party game, gone native. Five games, live maps, one Android app.',
  banner: 'bendermobile_home.jpg',

  about:
    'Bender Mobile is a native Android/iOS port of the Bender party game — a 1:1 recreation of the web app, built with Expo and React Native and wired to the exact same Laravel backend.\n\n' +
    'It carries all five games: Never Have I Ever, Truth or Dare, Pub Quiz, Fuck Marry Kill, and The World\'s End — a location-aware pub-crawl mode that plots a real route between bars near you on a live neon map. The card games reproduce the web feel down to the 600ms 3D card flip, the spiciness slider, per-game penalty icons, and no-repeat decks — now with native haptics on every tap.\n\n' +
    'Optional accounts (email or Google sign-in) sync your settings across devices, with the session token kept in the device secure store. Built for the store from day one: EAS cloud builds, over-the-air JS updates, Sentry crash reporting, and privacy-lean PostHog analytics. Heading to Google Play closed testing.',

  highlights: [
    { number: '5', label: 'Games in one native app' },
    { number: '1:1', label: 'Parity with the web app' },
    { number: 'SDK 57', label: 'Expo · React Native 0.86' },
    { number: 'Live', label: 'Maps + pub-crawl routing' },
  ],

  features: [
    {
      name: 'Five party games in one app',
      description:
        'Never Have I Ever, Truth or Dare, Pub Quiz, Fuck Marry Kill, and The World\'s End — each with its own deck, categories, and pacing, all sharing one card-flip UI so the controls feel consistent across modes.',
    },
    {
      name: "The World's End — live pub-crawl maps",
      description:
        'A location-aware mode that plots a road-following route between real bars near you on a neon MapLibre map, with numbered stops and escalating challenges. Uses expo-location for geolocation and OSRM for routing, drawing live venue data from the backend.',
    },
    {
      name: 'Native card-flip UI with haptics',
      description:
        'The web app\'s 600ms 3D card flip rebuilt on Reanimated 4 — the incoming face is pre-loaded before the flip so there\'s no pop-in. Every draw, label, and next-round fires a haptic tap. Respects the OS reduce-motion setting.',
    },
    {
      name: 'Optional accounts + Google sign-in',
      description:
        'Play with no account, or sign in with email or Google to sync settings across devices. Auth runs on Laravel Sanctum tokens (separate from the content master key); the token lives in expo-secure-store, never plain storage.',
    },
    {
      name: 'Shared backend, exact web parity',
      description:
        'Consumes the same versioned bender-api as the web frontend. Local persistence uses AsyncStorage keys identical to the web\'s localStorage keys, so the data model maps 1:1. Fail-open kill-switches let any game be disabled server-side without an app update.',
    },
    {
      name: 'Built for the store',
      description:
        'EAS cloud builds (iOS without a Mac), over-the-air JS updates that ship fixes without store review, Sentry crash reporting, and PostHog product analytics configured privacy-lean (anonymous events, no IP storage). The whole app sits behind an 18+ age gate.',
    },
  ],

  techStack: [
    { name: 'React Native 0.86\n+ Expo SDK 57', reason: 'One codebase for Android and iOS with a managed native toolchain and cloud builds.' },
    { name: 'TypeScript (strict)', reason: 'Same type-safety posture as the web app, so game logic ports with minimal edits.' },
    { name: 'expo-router', reason: 'File-based typed routes that intentionally mirror the web app\'s URLs (/quiz/play, /never-have-i-ever/play…).' },
    { name: 'Reanimated 4', reason: 'Runs the 3D card flips and drawer transitions on the UI thread for 60fps native motion.' },
    { name: 'MapLibre + expo-location', reason: 'The World\'s End map, route rendering, and geolocation — an open-source native map stack, no Google Maps SDK lock-in.' },
    { name: 'AsyncStorage\n+ expo-secure-store', reason: 'Local game state under web-identical keys; the auth token isolated in the encrypted secure store.' },
    { name: 'Axios', reason: 'Same master-key API envelope as the web app — the content calls port almost verbatim.' },
    { name: 'Laravel bender-api', reason: 'The identical backend the web app uses — questions, categories, venues, reports, and accounts.' },
    { name: 'EAS Build + EAS Update', reason: 'Release builds and over-the-air JS updates; runtime-versioned so OTA only reaches matching native builds.' },
    { name: 'Sentry + PostHog (EU)', reason: 'Crash reporting and privacy-lean product analytics — both no-ops in development and without their keys.' },
  ],

  screenshots: [
    { file: 'bendermobile_home.jpg', caption: "Home — the new black / white / lime theme on a phone. The World's End headlines the grid, card games below, more coming soon." },
    { file: 'bendermobile_nhie.jpg', caption: 'Never Have I Ever — a drawn card with its category and penalty level, live from the shared backend. The header counter tracks the no-repeat deck.' },
    { file: 'bendermobile_tod.jpg', caption: 'Truth or Dare — on phones the cards stack: Truth drawn on top, Dare collapsed into a slim bar that expands on tap.' },
    { file: 'bendermobile_quiz.jpg', caption: 'Pub Quiz — tap for the question, tap again for the answer. Categorised questions drawn fresh from the API.' },
    { file: 'bendermobile_worldsend.jpg', caption: "The World's End — a crawl through Wrocław's old town: road-following route, numbered stops, ETAs, and only bars that are still open." },
    { file: 'bendermobile_profile.jpg', caption: 'Profile — optional accounts with email or Google sign-in. Accounts are never required; they just sync settings across devices.' },
  ],

  finish: {
    title: 'Ready to install',
    subtitle: 'Native Android build · heading to Google Play',
    text:
      'Bender Mobile is built and device-verified against the live production API, currently heading into Google Play closed testing. ' +
      'In the meantime the same games run in your browser at bender-app.eu.',
  },

  links: {
    demo: { label: 'Play the web version at bender-app.eu', url: 'https://bender-app.eu/' },
    repo: null,
  },
};

export default BenderMobileSetup;
