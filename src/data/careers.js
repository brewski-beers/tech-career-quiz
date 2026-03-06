/**
 * Career result metadata.
 *
 * Keys must match the category keys used in questions.js weights.
 * To add a new career: add its key to CATEGORY_KEYS and add a matching
 * entry to the `careers` object below.
 *
 * adjacentPaths: 2–3 keys that represent natural pivot roles.
 */

/** Ordered list of all category keys — single source of truth. */
export const CATEGORY_KEYS = ['IT', 'DEV', 'QA', 'PM', 'CS', 'ENT'];

/**
 * @typedef {Object} Career
 * @property {string} key
 * @property {string} title
 * @property {string} tagline       - One-line descriptor shown under the title.
 * @property {string} whyFits       - Paragraph explaining why this result fits.
 * @property {string[]} typicalWork - Day-to-day responsibilities.
 * @property {string[]} entryRoles  - Job titles to search for when starting out.
 * @property {string[]} firstSteps  - Concrete actions to take right now.
 * @property {string[]} adjacentPaths - 2–3 category keys worth exploring next.
 */

/** @type {Record<string, Career>} */
export const careers = {
  IT: {
    key: 'IT',
    title: 'IT Support / Help Desk',
    tagline: 'The first line of defence — the person who keeps everyone productive.',
    whyFits:
      'You combine patience with technical instinct. You get real satisfaction from solving practical problems fast and making technology invisible to the people who depend on it. You thrive on variety and the gratification of a closed ticket.',
    typicalWork: [
      'Diagnosing and resolving hardware, software, and network issues',
      'Managing user accounts, permissions, and device onboarding',
      'Maintaining asset inventory and patch compliance',
      'Writing runbooks and internal knowledge-base articles',
      'Escalating complex issues to Tier 2 or vendor support',
    ],
    entryRoles: [
      'IT Support Analyst',
      'Help Desk Technician',
      'Desktop Support Specialist',
      'Service Desk Agent',
    ],
    firstSteps: [
      'Earn CompTIA A+ to validate hardware and OS fundamentals',
      'Add CompTIA Network+ to cover networking basics',
      'Build a home lab: set up Active Directory, a ticketing system, and VMs',
      'Get hands-on with a real ticketing tool (Freshservice or Jira Service Management free tiers)',
      'Write up solved issues as knowledge-base articles to build a portfolio',
    ],
    adjacentPaths: ['DEV', 'QA', 'CS'],
  },

  DEV: {
    key: 'DEV',
    title: 'Junior Software Developer',
    tagline: 'The builder — turning ideas into working products with code.',
    whyFits:
      'You think in systems and love the craft of writing clean, purposeful code. You get a quiet thrill when something you built actually works end-to-end. The depth and breadth of software development keeps you engaged long-term.',
    typicalWork: [
      'Implementing features in web or mobile applications',
      'Writing and reviewing pull requests with teammates',
      'Debugging issues by tracing through a codebase',
      'Writing unit and integration tests alongside new code',
      'Collaborating with designers, PMs, and QA engineers in sprints',
    ],
    entryRoles: [
      'Junior Developer',
      'Graduate Software Engineer',
      'Frontend / Full-Stack Trainee',
      'Associate Engineer',
    ],
    firstSteps: [
      'Pick one language deeply: JavaScript/TypeScript or Python are the most employable starting points',
      'Build 2–3 complete, deployed projects — not just tutorials',
      'Learn Git, GitHub, and the basics of CI/CD pipelines',
      'Study data structures and algorithms for technical interviews',
      'Contribute to an open-source project to receive real code review feedback',
    ],
    adjacentPaths: ['QA', 'ENT', 'IT'],
  },

  QA: {
    key: 'QA',
    title: 'QA / Automation Engineer',
    tagline: 'The quality guardian — catching what everyone else misses.',
    whyFits:
      "You have a methodical mind and a healthy scepticism. You're energised by breaking things before users do, and you love the elegance of a well-structured, maintainable test suite. Details are not a burden to you — they're the point.",
    typicalWork: [
      'Writing and maintaining automated test suites (E2E, unit, API)',
      'Creating test plans and documenting test coverage',
      'Filing precise, reproducible bug reports with clear reproduction steps',
      'Participating in sprint planning to identify quality risks early',
      'Building and maintaining CI quality gates with the engineering team',
    ],
    entryRoles: [
      'Junior QA Engineer',
      'QA Analyst',
      'Test Engineer',
      'SDET (Software Development Engineer in Test)',
    ],
    firstSteps: [
      'Learn a modern test framework: Playwright or Cypress for web, pytest for backend',
      'Study test design techniques: equivalence partitioning and boundary analysis',
      'Get comfortable with REST API testing using Postman or k6',
      'Practise writing bug reports that developers find genuinely useful',
      'Pursue ISTQB Foundation certification or a practical QA bootcamp',
    ],
    adjacentPaths: ['DEV', 'PM', 'IT'],
  },

  PM: {
    key: 'PM',
    title: 'Technical Project Coordinator',
    tagline: 'The conductor — keeping every moving part in sync so teams can ship.',
    whyFits:
      "You're energised by people and systems in equal measure. You see the whole board, instinctively spot dependencies, and feel most productive when you've unblocked someone or brought order to a complex delivery. You lead through clarity.",
    typicalWork: [
      'Running standups, retrospectives, and sprint planning sessions',
      'Maintaining project timelines, risk registers, and status reports',
      'Coordinating between engineering, design, and business stakeholders',
      'Tracking scope changes and managing delivery expectations proactively',
      'Documenting decisions and ensuring information flows cleanly across teams',
    ],
    entryRoles: [
      'Junior Project Coordinator',
      'Associate Product Manager',
      'Scrum Master (entry level)',
      'Technical Programme Assistant',
    ],
    firstSteps: [
      'Get certified in Scrum: PSM I (Scrum.org) or CSM (Scrum Alliance)',
      'Learn a PM tool deeply — Jira, Linear, or Notion each have free tiers',
      'Practise building roadmaps and writing project charters from scratch',
      'Study stakeholder communication frameworks and risk management basics',
      'Shadow or assist a PM on a real project to see how theory meets reality',
    ],
    adjacentPaths: ['CS', 'DEV', 'ENT'],
  },

  CS: {
    key: 'CS',
    title: 'Technical Trainer / Customer Success',
    tagline: 'The bridge — making complex technology make sense to real humans.',
    whyFits:
      "You light up when someone finally gets it. You can read a room, adapt explanations on the fly, and you understand that technology only creates value when people can actually use it confidently. Empathy and technical knowledge are equally strong in you.",
    typicalWork: [
      'Designing and delivering onboarding training for new users or clients',
      'Creating video tutorials, help documentation, and knowledge-base content',
      'Running customer success check-ins and health reviews',
      'Identifying churn risks and working with product to address them',
      'Building internal enablement programmes for newly adopted tools',
    ],
    entryRoles: [
      'Customer Success Associate',
      'Technical Trainer',
      'Implementation Specialist',
      'Onboarding Specialist',
    ],
    firstSteps: [
      'Build a portfolio: create a training deck, a video walkthrough, or a help article',
      'Learn an LMS or CRM: TalentLMS, Gainsight, or HubSpot all have free tiers',
      'Study adult learning principles and the basics of instructional design',
      'Get experience presenting or facilitating groups — even informal settings count',
      'Pair with a CS team on a real onboarding project to learn the workflow end-to-end',
    ],
    adjacentPaths: ['PM', 'IT', 'ENT'],
  },

  ENT: {
    key: 'ENT',
    title: 'Entrepreneur / Freelance Builder',
    tagline: 'The owner — building, shipping, and owning something entirely your own.',
    whyFits:
      "You'd rather make a decision and own the outcome than wait for permission. You're energised by product thinking, direct customer conversations, and the leverage that comes from shipping something real. Ambiguity doesn't block you — it motivates you.",
    typicalWork: [
      'Identifying market problems and validating product ideas with real users',
      'Building MVPs using no-code tools, APIs, or your own code',
      'Managing customer acquisition, onboarding, and retention yourself',
      'Handling commercial operations: billing, contracts, and support',
      'Iterating on product based on user feedback and revenue signals',
    ],
    entryRoles: [
      'Freelance Developer / Designer',
      'Indie Hacker / Micro-SaaS Founder',
      'Technical Co-founder',
      'Contract Developer',
    ],
    firstSteps: [
      'Ship something small within 30 days — anything real and usable counts',
      'Learn the tools of leverage: Stripe, Vercel, Supabase, and no-code stacks',
      'Talk to 10 potential customers before writing a single line of code',
      'Study copywriting and basic marketing — distribution matters as much as product',
      'Join a founder community: Indie Hackers, MicroConf, or a local startup group',
    ],
    adjacentPaths: ['DEV', 'PM', 'CS'],
  },
};
