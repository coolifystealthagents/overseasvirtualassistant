export const site = {
  domain: 'OverseasVirtualAssistant.com',
  url: 'https://overseasvirtualassistant.com',
  slug: 'overseasvirtualassistant',
  brand: 'Overseas Virtual Assistant',
  primary: 'overseas virtual assistant',
  audience: 'companies hiring Filipino virtual assistants based in the Philippines for clearly scoped remote work',
  angle: 'Philippines-based VA hiring with clear role scope, time-zone planning, and quality controls',
  color: '#16a34a',
  accent: '#1d4ed8',
} as const;

export const roles = [
  { name: 'Executive assistant', fit: 'Calendar, inbox, travel, meeting notes, and daily admin follow-up.', guardrail: 'Keep money moves, legal calls, and final approvals with the owner.' },
  { name: 'Customer support assistant', fit: 'Ticket replies, order updates, simple refunds for review, and FAQ responses.', guardrail: 'Give clear rules for refunds, angry customers, and private customer data.' },
  { name: 'Lead follow-up assistant', fit: 'CRM updates, warm lead reminders, appointment booking, and quote follow-up.', guardrail: 'Use approved scripts. Do not promise pricing, delivery dates, or results without owner approval.' },
  { name: 'Operations assistant', fit: 'Reports, vendor updates, task tracking, SOP cleanup, and project reminders.', guardrail: 'Use weekly scorecards so small misses do not become quiet drift.' },
  { name: 'Bookkeeping support assistant', fit: 'Receipt sorting, invoice drafts, data entry, and report prep.', guardrail: 'Keep bank access, payments, tax advice, and final books review with a qualified owner.' },
  { name: 'CRM assistant', fit: 'Contact cleanup, pipeline notes, list hygiene, tagging, and simple dashboard prep.', guardrail: 'Limit export access and review records before campaigns go out.' },
] as const;

export const industries = ['real estate', 'healthcare offices', 'legal teams', 'ecommerce stores', 'coaches and agencies', 'home services'] as const;

export const stats = [
  { label: 'Role plan', value: 'Scope first', note: 'List the tasks, shift, tools, and owner-only decisions before recruiting.' },
  { label: 'First review', value: 'Use real work', note: 'Check examples from the first task lane before adding more work.' },
  { label: 'Access plan', value: 'Start small', note: 'Give each Filipino assistant only the accounts needed for the first tasks.' },
] as const;

export const timeZoneWindows = [
  { region: 'Philippines', window: 'US business-day coverage', use: 'Live calls, support, scheduling, and CRM follow-up', handoff: 'Use a planned night shift with clear breaks and escalation rules.' },
  { region: 'Philippines', window: 'US evening / early morning', use: 'Inbox cleanup, customer replies, admin, and ecommerce updates', handoff: 'Send work at day end. Review it the next morning.' },
  { region: 'Philippines', window: 'UK/EU business-day coverage', use: 'Research, operations support, and technical admin', handoff: 'Use a scheduled afternoon or evening shift in the Philippines.' },
  { region: 'Philippines', window: 'Asynchronous coverage', use: 'Reports, data cleanup, content prep, and back-office work', handoff: 'Batch the work with written notes and review it on your next workday.' },
] as const;

export const countryFits = [
  { country: 'Philippines only', overlap: 'Flexible shifts for US, UK, EU, or async work', bestFor: 'Customer support, admin, sales follow-up, operations, and specialist support', note: 'Every staffing plan uses Philippines-based talent. Choose the shift around the role and customer coverage needs.' },
] as const;

export const qaChecks = [
  'Give the assistant three good examples and one bad example for each task.',
  'Use a daily done list for week one, then move to a weekly scorecard.',
  'Review five real work samples before adding more tasks.',
  'Keep an escalation list for refunds, legal issues, angry customers, and money questions.',
  'Record a short screen-share for any task that takes more than two tries to explain.',
] as const;

export const securityBasics = [
  'Use a password manager instead of sending passwords in chat.',
  'Start with least-access permissions and add access only when needed.',
  'Turn on two-factor authentication for email, CRM, store, and finance tools.',
  'Use shared inboxes or role accounts where possible so access can be removed fast.',
  'Review access each month and remove tools the assistant no longer needs.',
] as const;

export const onboardingTimeline = [
  { day: 'Day 0', title: 'Prep the handoff', detail: 'List the first task lane, tools, sample work, and the decisions the assistant must send back to you.' },
  { day: 'Day 1', title: 'Run the first live walkthrough', detail: 'Share the screen, record the call, and ask the assistant to repeat the steps in their own words.' },
  { day: 'Days 2-5', title: 'Check real work daily', detail: 'Review five work samples, fix the SOP where the miss happened, and keep risky approvals with the owner.' },
  { day: 'Day 7', title: 'Decide what can grow', detail: 'Keep tasks scoring well, pause weak ones, and add one new task family only if the first lane is stable.' },
] as const;

export const globalWorkImages = [
  {
    src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80',
    alt: 'Remote team members planning overseas assistant work on laptops',
    label: 'Live handoff call',
  },
  {
    src: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80',
    alt: 'Business team reviewing a weekly assistant scorecard together',
    label: 'Weekly quality review',
  },
  {
    src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
    alt: 'Laptop dashboard for remote operations and overseas support work',
    label: 'Remote operations desk',
  },
] as const;

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  minutes: number;
  updated: string;
  takeaways: string[];
  sections: { heading: string; body: string; bullets?: string[] }[];
  faqs: { question: string; answer: string }[];
  sources: { name: string; url: string; note: string }[];
  image?: { src: string; alt: string };
  internalLinks?: string[];
  cta?: string;
};

export type ResearchPost = {
  slug: string; title: string; excerpt: string; published: string; updated?: string; methodology: string;
  headlineStat: { value: string; label: string; source: string };
  keyStats: { value: string; label: string }[];
  takeaways: string[];
  sections: { heading: string; body: string; table?: string[][] }[];
  sourceNotes: string; sources: { name: string; url: string; note: string }[];
  internalLinks: string[]; faqs: { question: string; answer: string }[];
  relatedResearch: string[]; image: { src: string; alt: string }; cta: string;
  serviceHandoff?: { href: string; label: string; copy: string };
};

export const blogPosts: BlogPost[] = [
  {
    "slug": "philippines-virtual-assistant-calendar-management",
    "title": "When is calendar management a good Philippines virtual assistant role?",
    "excerpt": "Use rules for scheduling, time zones, and protected work without silently setting priorities.",
    "minutes": 8,
    "updated": "2026-08-17",
    "takeaways": [
      "Publish meeting and exception rules.",
      "Show time zones and buffers.",
      "Escalate priority conflicts."
    ],
    "sections": [
      {
        "heading": "Delegate coordination",
        "body": "The assistant can propose times, collect availability, add agendas, and protect known focus blocks. The owner decides which commitment wins in a conflict."
      },
      {
        "heading": "Make time zones explicit",
        "body": "Use local time and written dates for important meetings. Travel and daylight-saving changes are reasons to confirm, not assumptions."
      },
      {
        "heading": "Record exceptions",
        "body": "Moving recurring meetings, shortening buffers, or accepting unfamiliar invites should be visible in the handoff."
      }
    ],
    "faqs": [
      {
        "question": "Can the assistant decline meetings?",
        "answer": "Only within pre-approved categories; ambiguous invitations go to the owner."
      }
    ],
    "sources": [
      {
        "name": "National Institute of Standards and Technology",
        "url": "https://www.nist.gov/itl/smallbusinesscyber",
        "note": "small-business security context"
      }
    ]
  },
  {
    "slug": "philippines-virtual-assistant-remote-onboarding",
    "title": "What should a remote assistant’s first week include?",
    "excerpt": "An onboarding sequence that builds context, safe access, and review habits before broader delegation.",
    "minutes": 10,
    "updated": "2026-08-17",
    "takeaways": [
      "Start with one bounded assignment.",
      "Grant only needed access.",
      "Use feedback before adding volume."
    ],
    "sections": [
      {
        "heading": "Explain context",
        "body": "Connect the task to the customer, definition of done, examples, and escalation path; a tool list is not a role."
      },
      {
        "heading": "Supervise one task",
        "body": "Review an end-to-end result together and clarify the instructions before expanding the queue."
      },
      {
        "heading": "Expand access deliberately",
        "body": "Use individual accounts and review permissions as responsibilities change."
      }
    ],
    "faqs": [
      {
        "question": "When should responsibility expand?",
        "answer": "When the assistant can explain accurate outcomes, boundaries, evidence, and escalation—not merely after a number of days."
      }
    ],
    "sources": [
      {
        "name": "National Institute of Standards and Technology",
        "url": "https://www.nist.gov/itl/smallbusinesscyber",
        "note": "small-business security context"
      }
    ]
  },
  {
    "slug": "philippines-virtual-assistant-travel-planning",
    "title": "Travel planning support from a Philippines virtual assistant",
    "excerpt": "Define research, itinerary, calendar, and confirmation tasks while keeping final bookings under the right approval.",
    "minutes": 12,
    "updated": "2026-08-12",
    "takeaways": [
      "Define the finished handoff and the decisions that still belong to the owner.",
      "Start with representative examples and the smallest access level that fits the work.",
      "Review real results early, then widen the role only when quality is dependable."
    ],
    "sections": [
      {
        "heading": "Scope the first assignment",
        "body": "Travel planning support from a Philippines virtual assistant works best when the first assignment has a named owner, a clear starting point, and a finished output. Define research, itinerary, calendar, and confirmation tasks while keeping final bookings under the right approval. Write down what the assistant may complete alone and what must pause for review.",
        "bullets": [
          "Name the records, tools, and information needed.",
          "Show examples of an acceptable result.",
          "Set a stop rule for missing context or an unusual request."
        ]
      },
      {
        "heading": "Give context without giving away every decision",
        "body": "A useful handoff explains the customer or business context, the expected response, and the source of truth. Keep sensitive commitments, professional judgment, and exceptions with the owner or an authorized manager. This makes the role useful without making the assistant guess.",
        "bullets": [
          "Use plain language for priorities and response windows.",
          "List the questions that require escalation.",
          "Keep approvals visible in the same place as the work."
        ]
      },
      {
        "heading": "Review the first real work",
        "body": "Look at a small set of completed items during the first week. Check accuracy, tone, completeness, and whether the handoff contains enough information for the next person to act. Correct the instruction when a recurring mistake points to an unclear rule."
      },
      {
        "heading": "Protect access and continuity",
        "body": "Use individual accounts where possible, enable multi-factor authentication, and give access only to the systems needed for the assignment. Keep a simple record of open items and ownership so work can continue through a missed shift or a change in scope."
      },
      {
        "heading": "End with a clean next step",
        "body": "The assistant should report completed work, unresolved questions, exceptions, and anything waiting for approval. A short, consistent handoff lets the manager decide what to release, revise, or pause without retracing the entire task."
      }
    ],
    "faqs": [
      {
        "question": "What should be delegated first?",
        "answer": "Start with repeatable, reviewable work that has a clear output and a safe pause point when context is missing."
      },
      {
        "question": "Who owns the final decision?",
        "answer": "A named owner or authorized manager should keep sensitive commitments, exceptions, and decisions that require professional judgment."
      }
    ],
    "sources": [
      {
        "name": "U.S. Small Business Administration",
        "url": "https://www.sba.gov/business-guide/manage-your-business/hire-manage-employees",
        "note": "planning and managing a small-business team"
      },
      {
        "name": "National Institute of Standards and Technology",
        "url": "https://www.nist.gov/itl/smallbusinesscyber",
        "note": "small-business cybersecurity practices"
      }
    ],
    "internalLinks": [
      "/services",
      "/contact"
    ],
    "cta": "Need help defining the role? Share the task lane, tools, schedule, and owner rules with our staffing team."
  }
];

export const staffingOffer = {
  partner: 'our staffing team',
  promise: 'Get a Philippines staffing plan built around the work you need handled.',
  fit: [
    'business owners who want Filipino remote staff but do not want to screen alone',
    'teams that want Philippines-based support and a clear manager path',
    'companies that need help with admin, operations, customer support, calls, bookkeeping, development, or marketing work',
  ],
  included: [
    'role planning call to turn your task list into a clear staffing scope',
    'candidate matching based on skills, schedule, tools, and communication needs',
    'onboarding guidance for SOPs, scorecards, reporting, and safe tool access',
    'managed support so quality, attendance, and replacement questions do not sit only on the owner',
  ],
  proof: [
    'clear task scope before hiring',
    'weekly reporting rhythm',
    'named accountability and escalation path',
    'simple handoff plan for tools, SOPs, and quality checks',
  ],
} as const;

export const leadQuestions = [
  'What work do you want off your plate first?',
  'Which tools, inboxes, phones, CRMs, or systems will the staff member use?',
  'What hours, time zone, and response time do you need?',
  'Who checks quality during the first two weeks?',
  'What should the staff member never decide without approval?',
] as const;

export const staffingProcess = [
  { step: '1', title: 'Map the role', body: 'We turn messy tasks into one clear role with outcomes, tools, limits, and a first-week checklist.' },
  { step: '2', title: 'Match the staff', body: 'our staffing team can help match Filipino staff to the work, shift, communication needs, and skill level you need.' },
  { step: '3', title: 'Launch with control', body: 'Start with SOPs, sample work, limited access, daily review, and a simple scorecard so quality is easy to see.' },
  { step: '4', title: 'Scale what works', body: 'Once the first tasks are stable, add more work, better reporting, and stronger delegation without guessing.' },
] as const;

export const staffingFitNote = 'Every staffing plan depends on role scope, schedule, skills, tools, and management needs. Send the role details and our staffing team can guide the best fit.';
