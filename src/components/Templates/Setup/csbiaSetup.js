const CSBIASetup = {
  projectName: 'CS-BIA',
  publisher: 'Lucas Majerski',
  version: '2026.12',
  tagline: 'Brothers in Arms - Resurrected. A Polish Counter-Strike 1.6 network, brought back.',
  banner: 'csbia_home.jpg',

  about:
    'CS-BIA (Brothers in Arms) was a Polish Counter-Strike 1.6 server network that ran from 2010 to 2015. When it closed, its forum had about 17,800 registered players. I played there a lot as a kid, bought the expired domain, and I am now bringing the community back.\n\n' +
    "The new cs-bia.eu runs on Agares CMS, and it is the first real home of the CMS's forum module: boards per game server, admin applications, appeals, player reports, profiles with reputation and badges, a moderation panel for forum staff without CMS access. The same site carries a launch poll on the home page, support tickets, donations through Stripe and pages for servers, bans, ranking and VIP.\n\n" +
    "The Discord server is built by BiA Bot, my own bot in Node.js. The whole server - roles, categories, channels, permissions, onboarding, AutoMod rules and the bot's own messages - lives as config in the repo. The bot shows a plan of changes before it applies them and merges changes made by hand in Discord, so the server can be edited both ways. The game servers come next, one by one, in the order players vote for.",

  highlights: [
    { number: '2010-2015', label: 'The original network' },
    { number: '17,800', label: 'Registered players on the old forum' },
    { number: '35+', label: 'Discord channels built from config' },
    { number: '27', label: 'Forum tables in Agares CMS' },
  ],

  features: [
    {
      name: 'Forum on Agares CMS',
      description:
        'Categories, boards with sub-boards, threads and Markdown posts with images, quotes, @mentions, polls, reactions, prefixes and solved threads. Members follow threads, get notifications, send private messages from a corner widget and set a profile with a cover image, contacts like Steam and Discord, and a status. Replies and reactions go through fetch(), with no page reload.',
    },
    {
      name: 'Moderation with staff tiers',
      description:
        'Forum roles can carry a staff level, so a moderator works from the forum side with no CMS account. A matrix of nine actions (approve, edit, delete, pin and lock, move, warn, ban, trash, log) is set for three tiers. Reports, an approval queue for new members, warnings, bans, word filter, flood and link limits, and a full moderation log.',
    },
    {
      name: 'Reputation, ranks and badges',
      description:
        'One "+" per member on another member\'s profile, ranks by post count, hand-given forum roles and badges like "Weteran BiA" for players from the old servers. Posts take anonymous up and down votes that never count toward a profile.',
    },
    {
      name: 'Tickets with a Discord bridge',
      description:
        'Players open tickets by type (player report, ban appeal, payment, other), each with its own questions. Staff claim, note and close them in a queue. A member links a Discord account, and a scoped API lets the bot read and write tickets, so a ticket from Discord and one from the site are one record.',
    },
    {
      name: 'Donations and launch poll',
      description:
        'One-time and monthly support through Stripe with a supporters wall; a donation is marked paid only from what Stripe sends, never from the browser. The home page poll lets players pick which server starts first.',
    },
    {
      name: 'BiA Bot: Discord server as code',
      description:
        'A CLI with plan, apply and pull. Plan shows every change; apply builds roles, channels, permissions, onboarding, AutoMod and the bot\'s messages; pull brings manual changes back into the config with a three-way merge between the last snapshot, the live server and the config. The runtime logs joins, leaves, edits and deletes, and runs on a shared host under a cron watchdog.',
    },
  ],

  techStack: [
    { name: 'Agares CMS\n(Laravel 13 + MySQL)', reason: 'The site, forum, tickets and donations are CMS modules. Each is switched on per site and costs nothing on sites that keep it off.' },
    { name: 'Node.js + discord.js 14', reason: 'BiA Bot: the server setup CLI and the logging runtime in one small codebase.' },
    { name: 'Stripe', reason: 'Donations, with its own webhook so it works with the shop switched off.' },
    { name: 'ReHLDS + AMX Mod X', reason: 'The planned game server stack for CS 1.6, Steam players only.' },
    { name: 'Shared hosting + cron', reason: 'The bot runs on the same shared host as the site, restarted every minute by a cron job behind flock if it stops.' },
  ],

  screenshots: [
    { file: 'csbia_home.jpg', caption: 'Home page - "Brothers in Arms - Resurrected" with the launch poll: which server starts first.' },
    { file: 'csbia_forum.jpg', caption: 'Forum index - network, server and administration boards with thread and post counts.' },
    { file: 'csbia_thread.jpg', caption: 'Pinned, locked thread - author card with staff role, badges, post count and reputation.' },
    { file: 'csbia_profile.jpg', caption: 'Member profile - cover image, roles, stats and badges like "Weteran BiA" for players from the old servers.' },
    { file: 'csbia_servers.jpg', caption: 'Servers - the CS 1.6 line-up with connect buttons, waiting for launch.' },
    { file: 'csbia_donate.jpg', caption: 'Donations - Stripe payments, suggested amounts and a supporters wall.' },
  ],

  finish: {
    title: 'Live - game servers next',
    subtitle: 'The site, forum and Discord are up',
    text: "That's the tour. cs-bia.eu, its forum and the Discord server are live; the game servers start one by one, in the order players vote for on the home page.",
  },

  links: {
    demo: { label: 'Visit cs-bia.eu', url: 'https://cs-bia.eu' },
    repo: null,
  },
};

export default CSBIASetup;
