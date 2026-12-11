const PersonalHQSetup = {
  projectName: 'Personal HQ',
  publisher: 'Lucas Majerski',
  version: '2026.12',
  tagline: 'A private command centre for projects and tasks, run by people and their AI agents together.',
  banner: null,

  about:
    'Personal HQ is the private system I run Agares and my client work from. Its second version, rebuilt from scratch in December 2026, is a hosted team tool: one Laravel application with PostgreSQL holds every project and task, while decisions, notes and history stay in my Obsidian knowledge base, linked from each project.\n\n' +
    'The core rule: one service layer is the only way to change data. The web app, the phone app, the PC client and AI agents over MCP all go through it, and every change lands in an activity log that records who made it and from which client. Each person connects their own AI client - Claude Code or any MCP client - with a personal token, and pays for their own AI usage.\n\n' +
    'The first version proved the workflows: AI agents behind an approval queue, an IMAP email assistant, Allegro marketplace sync, scheduled reports. The rewrite starts with the part used every day - projects and tasks, with very few clicks per action - and brings the other modules back one at a time.',

  highlights: [
    { number: 'MCP', label: '12 tools for AI agents, personal tokens' },
    { number: '3', label: 'Clients: web, phone, PC' },
    { number: 'Own AI', label: 'Each person brings their own Claude login' },
    { number: 'Private', label: 'Invite-only, never public-facing' },
  ],

  features: [
    {
      name: 'Keyboard-first task screens',
      description:
        'Today, All tasks and Projects, as a list or a board. Quick add understands `#project !high >today @me`, Ctrl+K opens a command palette, and single keys do the rest: J and K move, X completes, T plans for today, S changes status, 0 to 3 set priority. Changes are optimistic, so the screen never waits for the server.',
    },
    {
      name: 'MCP server for AI agents',
      description:
        '12 tools behind Sanctum personal tokens: list workspaces, projects and tasks, today\'s plan, create, update, complete, reopen, delete and restore tasks, create and update projects, with assignees by "me" or email. Claude Code files and closes tasks during a coding session, and the change shows up on every open screen within seconds.',
    },
    {
      name: 'PC client',
      description:
        'An Electron app that holds no data: the hosted app in its own window, a tray icon, a quick-add window on a global hotkey, a daily reminder with overdue and planned counts, desktop notifications, and one click to connect Claude Code (it creates a token and registers the MCP server).',
    },
    {
      name: 'J.A.R.B.I.S console',
      description:
        "A console in the PC client that runs Claude through the Claude Agent SDK on the person's own subscription, inside the knowledge base folder, with the HQ tools attached. HQ tools and file reads run freely; file edits, shell, web and other tools open an Allow or Deny dialog. The gate is a PreToolUse hook, because a live test showed the SDK callback being skipped by the user's own allow rules.",
    },
    {
      name: 'Unattended delegation',
      description:
        'Delegate a task with an optional instruction and it goes into a queue. The PC client of the person who delegated picks it up, runs the agent with nobody watching and posts a report to the task. Off by default, behind a confirmation. The run may read files, use the HQ tools and edit the knowledge base outside raw sources; no shell, no web, one run at a time, stopped after 15 minutes.',
    },
    {
      name: 'Teams, roles and live updates',
      description:
        'Workspaces with owner, admin and member roles. Accounts exist only through invitation links: valid for 7 days, used once, only a hash of the token stored. Assignees, in-app notifications and a bell. Open screens poll a 4-second pulse instead of an SSE stream, because a stream would hold one PHP worker per open tab.',
    },
    {
      name: 'Phone version',
      description:
        'The same web app, installable on the home screen: full-screen task panel, 44 px touch targets, a board that swipes sideways. One codebase, no app store.',
    },
  ],

  techStack: [
    { name: 'Laravel 13 + PHP 8.4', reason: 'Service layer, Fortify auth, Sanctum tokens and `laravel/mcp` for the MCP server - one framework for the web app and the AI door.' },
    { name: 'PostgreSQL 17', reason: 'The single truth for projects and tasks: safe concurrent writes from people and agents, soft deletes, an activity log.' },
    { name: 'Inertia 3 + React 19\n+ TypeScript', reason: 'SPA feel without a separate API for the interface; the MCP server is the only external door.' },
    { name: 'Tailwind 4 + shadcn/ui', reason: 'Agares brand look, light and dark, built from accessible primitives.' },
    { name: 'Electron', reason: 'PC client with tray, global hotkey and notifications. It shows the hosted app and keeps no data, so there is nothing to sync.' },
    { name: 'Claude Agent SDK', reason: "Console and delegated runs on each person's own Claude login; the server never holds AI credentials." },
    { name: 'Obsidian vault\n(Markdown)', reason: 'Knowledge stays in files - decisions, notes, history - linked from every project in HQ.' },
  ],

  screenshots: [],

  finish: {
    title: 'Private by design',
    subtitle: 'Running locally, first hosted deploy next',
    text:
      "That's the tour. Personal HQ is private and has no public demo - it holds real projects and client work.\n\n" +
      'The rewrite runs locally while it grows. Its first deploy goes to the Agares server, invite-only, and the modules of the first version (approval queue, email assistant, reports, Allegro) come back one at a time.',
  },

  links: {
    demo: null,
    repo: null,
  },
};

export default PersonalHQSetup;
