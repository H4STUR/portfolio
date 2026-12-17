const PersonalHQSetup = {
  projectName: 'Personal HQ',
  publisher: 'Lucas Majerski',
  version: '2026.12',
  tagline: 'A private command centre for projects and tasks, run by people and their AI agents together.',
  banner: 'hq_today.jpg',

  about:
    'Personal HQ is the private system I run Agares and my client work from. Its second version, rebuilt from scratch in December 2026, is a hosted team tool: one Laravel application with PostgreSQL holds every project and task, while decisions, notes and history stay in my Obsidian knowledge base, linked from each project.\n\n' +
    'The core rule: one service layer is the only way to change data. The web app, the phone app, the PC client and AI agents over MCP all go through it, and every change lands in an activity log that records who made it and from which client. Each person connects their own AI client - Claude Code or any MCP client - with a personal token, and pays for their own AI usage.\n\n' +
    'The first version proved the workflows: AI agents behind an approval queue, an IMAP email assistant, Allegro marketplace sync, scheduled reports. The rewrite started with the part used every day - projects and tasks, with very few clicks per action - and within its first week brought back notes, shared files, an IMAP mailbox, named agents and the approval queue. Allegro sync and scheduled reports come next.',

  highlights: [
    { number: 'MCP', label: '18 tools for AI agents, personal tokens' },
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
        '18 tools behind Sanctum personal tokens: workspaces, projects and tasks (list, create, update, complete, reopen, delete, restore), today\'s plan, mail (list and read messages, turn one into a task, draft a reply) and approvals (list, request), with assignees by "me" or email. Claude Code files and closes tasks during a coding session, and the change shows up on every open screen within seconds.',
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
      name: "Agents and the approval queue",
      description:
        "Named agents, each with its own instructions, a workspace, a scope (tasks, vault or mail) and a 15-minute limit. Runs show live progress and token counts, and finished ones leave a report. Anything that cannot be undone - sending an email, deleting a project with its tasks - waits in an approval queue that shows exactly what will run and expires if nobody decides. Owners and admins decide with one key: A approves, R rejects.",
    },
    {
      name: "Mail",
      description:
        "An IMAP mailbox inside HQ, driven from the keyboard: J and K move, Enter opens, U shows unread only, T turns a message into a task on any project, R starts a reply. Replies drafted by people or agents through MCP go through the approval queue before they are sent.",
    },
    {
      name: "Notes and shared files",
      description:
        "Notes tied to a workspace and project, searchable, with who saved them and when. Shared files per workspace and project: up to 10 files at once, 25 MB each, downloadable by everyone in the workspace.",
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

  screenshots: [
    { file: 'hq_today.jpg', caption: "Today - overdue, planned and in-progress tasks across every workspace, filtered to Mine or one workspace with a click." },
    { file: 'hq_task_panel.jpg', caption: "Task panel - status, priority, planned and due day, project, assignee and notes, plus a live agent run on the task with a Stop button." },
    { file: 'hq_tasks.jpg', caption: "All tasks as a list, grouped by project. / filters, quick add files a task with #project, single keys do the rest." },
    { file: 'hq_board.jpg', caption: "Board view - To do, In progress and Waiting columns, with project, due day and priority on every card." },
    { file: 'hq_projects.jpg', caption: "Projects grouped by workspace, each with its next task and open count." },
    { file: 'hq_project.jpg', caption: "One project - open tasks with priority, dates and assignees, and what was recently completed." },
    { file: 'hq_notes.jpg', caption: "Notes - searchable, tied to a workspace and project, with who saved them and when." },
    { file: 'hq_files.jpg', caption: "Shared files - upload to a workspace and project, up to 10 files at once, 25 MB each." },
    { file: 'hq_mail.jpg', caption: "Mail - an IMAP inbox inside HQ. J and K move, Enter opens, U shows unread only." },
    { file: 'hq_mail_message.jpg', caption: "A message with an agent's reply drafted through MCP. T makes a task, R replies; the reply waits for approval before it is sent." },
    { file: 'hq_agents.jpg', caption: "Agents - each with its own instructions, scope (tasks, vault, mail) and 15-minute limit. Live runs with progress and token counts, finished runs with a report." },
    { file: 'hq_approvals.jpg', caption: "Approval queue - sending mail or deleting a project waits here, shows exactly what will run, and expires if nobody decides. A approves, R rejects." },
    { file: 'hq_command_palette.jpg', caption: "Ctrl+K command palette - jump to any screen or project, with G-key shortcuts." },
  ],

  finish: {
    title: 'Private by design',
    subtitle: 'Running locally, deploy pipeline ready',
    text:
      "That's the tour. Personal HQ is private and has no public demo - it holds real projects and client work.\n\n" +
      'The rewrite runs locally while it grows. A GitHub Actions pipeline that deploys only after the tests pass is ready for the Agares server, invite-only. Allegro sync and scheduled reports come back next.\n\nThe screenshots show demo data, not real projects.',
  },

  links: {
    demo: null,
    repo: null,
  },
};

export default PersonalHQSetup;
