/**
 * Quiz questions with weighted scoring.
 *
 * Category keys:
 *   IT  — IT Support / Help Desk
 *   DEV — Junior Software Developer
 *   QA  — QA / Automation Engineer
 *   PM  — Technical Project Coordinator
 *   CS  — Technical Trainer / Customer Success
 *   ENT — Entrepreneur / Freelance Builder
 *
 * Each answer option has `weights` mapping category keys to point values (0–3).
 * Max weight per option per category is 3; options may award points to multiple
 * categories to reflect roles that genuinely overlap.
 *
 * To add/edit questions: follow the same shape below.
 * To add a new category: add its key here AND update src/data/careers.js.
 */

/** @typedef {{ IT: number, DEV: number, QA: number, PM: number, CS: number, ENT: number }} Weights */
/** @typedef {{ text: string, weights: Weights }} Option */
/** @typedef {{ id: string, text: string, options: Option[] }} Question */

/** @type {Question[]} */
export const questions = [
  {
    id: 'q1',
    text: 'What excites you most about working in tech?',
    options: [
      {
        text: 'Helping people solve their day-to-day tech problems',
        weights: { IT: 3, DEV: 0, QA: 0, PM: 0, CS: 2, ENT: 0 },
      },
      {
        text: 'Building things from scratch with code',
        weights: { IT: 0, DEV: 3, QA: 1, PM: 0, CS: 0, ENT: 2 },
      },
      {
        text: 'Making sure software is flawless before users see it',
        weights: { IT: 0, DEV: 1, QA: 3, PM: 0, CS: 0, ENT: 0 },
      },
      {
        text: 'Keeping teams aligned and projects on track',
        weights: { IT: 0, DEV: 0, QA: 0, PM: 3, CS: 1, ENT: 1 },
      },
      {
        text: 'Teaching others how technology can change their work',
        weights: { IT: 1, DEV: 0, QA: 0, PM: 0, CS: 3, ENT: 0 },
      },
      {
        text: 'Owning something end-to-end and shipping it yourself',
        weights: { IT: 0, DEV: 2, QA: 0, PM: 1, CS: 0, ENT: 3 },
      },
    ],
  },
  {
    id: 'q2',
    text: 'When software or a system breaks, you instinctively...',
    options: [
      {
        text: 'Check logs, settings, and restart services to isolate the cause',
        weights: { IT: 3, DEV: 1, QA: 2, PM: 0, CS: 0, ENT: 0 },
      },
      {
        text: 'Open the codebase and start tracing where things went wrong',
        weights: { IT: 0, DEV: 3, QA: 1, PM: 0, CS: 0, ENT: 1 },
      },
      {
        text: 'Write a failing test to reproduce the bug before touching anything',
        weights: { IT: 0, DEV: 1, QA: 3, PM: 0, CS: 0, ENT: 0 },
      },
      {
        text: 'Coordinate with the team: triage, assign, track to resolution',
        weights: { IT: 1, DEV: 0, QA: 0, PM: 3, CS: 1, ENT: 0 },
      },
      {
        text: 'Write up a clear explanation to help non-technical people understand it',
        weights: { IT: 1, DEV: 0, QA: 0, PM: 0, CS: 3, ENT: 0 },
      },
      {
        text: 'See it as a gap in the product — and start prototyping a better solution',
        weights: { IT: 0, DEV: 2, QA: 0, PM: 0, CS: 0, ENT: 3 },
      },
    ],
  },
  {
    id: 'q3',
    text: 'Pick the task you would genuinely rather spend four hours on:',
    options: [
      {
        text: 'Configuring and troubleshooting a new employee\'s entire workstation',
        weights: { IT: 3, DEV: 0, QA: 0, PM: 0, CS: 1, ENT: 0 },
      },
      {
        text: 'Implementing a new feature end-to-end in a web application',
        weights: { IT: 0, DEV: 3, QA: 0, PM: 0, CS: 0, ENT: 1 },
      },
      {
        text: 'Writing an automated regression suite for a checkout flow',
        weights: { IT: 0, DEV: 1, QA: 3, PM: 0, CS: 0, ENT: 0 },
      },
      {
        text: 'Building a project timeline, dependencies map, and risk register',
        weights: { IT: 0, DEV: 0, QA: 0, PM: 3, CS: 0, ENT: 1 },
      },
      {
        text: 'Creating and running an onboarding training session for new users',
        weights: { IT: 1, DEV: 0, QA: 0, PM: 0, CS: 3, ENT: 0 },
      },
      {
        text: 'Validating a business idea and wiring up a working landing page',
        weights: { IT: 0, DEV: 2, QA: 0, PM: 1, CS: 0, ENT: 3 },
      },
    ],
  },
  {
    id: 'q4',
    text: 'How do you feel about writing documentation?',
    options: [
      {
        text: 'I love it — clear docs save everyone time and reduce repeat questions',
        weights: { IT: 2, DEV: 0, QA: 1, PM: 1, CS: 3, ENT: 0 },
      },
      {
        text: "It's necessary — I write it but I'd rather be coding",
        weights: { IT: 0, DEV: 2, QA: 2, PM: 0, CS: 0, ENT: 1 },
      },
      {
        text: 'I build doc-generation and test coverage reports into my workflow',
        weights: { IT: 0, DEV: 1, QA: 3, PM: 0, CS: 0, ENT: 0 },
      },
      {
        text: 'I use docs to manage project handoffs and decision logs',
        weights: { IT: 0, DEV: 0, QA: 0, PM: 3, CS: 1, ENT: 0 },
      },
      {
        text: 'I write runbooks and knowledge-base articles specifically for end users',
        weights: { IT: 3, DEV: 0, QA: 0, PM: 0, CS: 2, ENT: 0 },
      },
      {
        text: "I avoid it when I can — I'd rather ship something tangible",
        weights: { IT: 0, DEV: 1, QA: 0, PM: 0, CS: 0, ENT: 3 },
      },
    ],
  },
  {
    id: 'q5',
    text: 'Which workday sounds most energising to you?',
    options: [
      {
        text: 'Working through a queue of support tickets — each one a small puzzle to solve',
        weights: { IT: 3, DEV: 0, QA: 0, PM: 0, CS: 1, ENT: 0 },
      },
      {
        text: 'Deep-focus coding sessions, PR reviews, and shipping features',
        weights: { IT: 0, DEV: 3, QA: 1, PM: 0, CS: 0, ENT: 1 },
      },
      {
        text: 'Running test cycles, writing automation scripts, and filing precise bug reports',
        weights: { IT: 0, DEV: 1, QA: 3, PM: 0, CS: 0, ENT: 0 },
      },
      {
        text: 'Standups, unblocking people, managing scope, and updating stakeholders',
        weights: { IT: 0, DEV: 0, QA: 0, PM: 3, CS: 1, ENT: 0 },
      },
      {
        text: 'Running webinars, writing tutorials, and jumping on customer success calls',
        weights: { IT: 1, DEV: 0, QA: 0, PM: 0, CS: 3, ENT: 0 },
      },
      {
        text: 'Deciding what to build next, making it, and pushing it live yourself',
        weights: { IT: 0, DEV: 2, QA: 0, PM: 1, CS: 0, ENT: 3 },
      },
    ],
  },
  {
    id: 'q6',
    text: 'When you join a new team or project, you naturally...',
    options: [
      {
        text: 'Ask "what\'s broken?" and start fixing things that slow people down',
        weights: { IT: 3, DEV: 0, QA: 1, PM: 0, CS: 1, ENT: 0 },
      },
      {
        text: 'Read the codebase to understand the architecture before touching anything',
        weights: { IT: 0, DEV: 3, QA: 1, PM: 0, CS: 0, ENT: 0 },
      },
      {
        text: 'Look for gaps in test coverage and quality processes',
        weights: { IT: 0, DEV: 0, QA: 3, PM: 1, CS: 0, ENT: 0 },
      },
      {
        text: 'Map out responsibilities, dependencies, and create a shared plan',
        weights: { IT: 0, DEV: 0, QA: 0, PM: 3, CS: 1, ENT: 0 },
      },
      {
        text: 'Introduce yourself by offering to run a knowledge-sharing session',
        weights: { IT: 1, DEV: 0, QA: 0, PM: 0, CS: 3, ENT: 0 },
      },
      {
        text: 'Spot processes that could be a product, and start exploring the opportunity',
        weights: { IT: 0, DEV: 1, QA: 0, PM: 1, CS: 0, ENT: 3 },
      },
    ],
  },
  {
    id: 'q7',
    text: 'When picking up a brand-new technical skill, you prefer to...',
    options: [
      {
        text: 'Watch a walkthrough video, then ask a colleague to show me their setup',
        weights: { IT: 2, DEV: 0, QA: 0, PM: 0, CS: 1, ENT: 0 },
      },
      {
        text: 'Read the official docs and immediately build a small project',
        weights: { IT: 0, DEV: 3, QA: 1, PM: 0, CS: 0, ENT: 2 },
      },
      {
        text: 'Study the spec, then methodically test every edge case',
        weights: { IT: 0, DEV: 1, QA: 3, PM: 0, CS: 0, ENT: 0 },
      },
      {
        text: 'Take a structured course with milestones and a clear path',
        weights: { IT: 1, DEV: 1, QA: 0, PM: 2, CS: 2, ENT: 0 },
      },
      {
        text: 'Teach it to someone else right away — that\'s how I retain it',
        weights: { IT: 0, DEV: 0, QA: 0, PM: 0, CS: 3, ENT: 1 },
      },
      {
        text: 'Build something real that generates value or solves my own problem',
        weights: { IT: 0, DEV: 2, QA: 0, PM: 0, CS: 0, ENT: 3 },
      },
    ],
  },
  {
    id: 'q8',
    text: 'Which team environment sounds most like where you would thrive?',
    options: [
      {
        text: 'IT helpdesk or sysadmin role at a company with 100+ staff',
        weights: { IT: 3, DEV: 0, QA: 0, PM: 0, CS: 1, ENT: 0 },
      },
      {
        text: 'A product engineering team at a growing startup',
        weights: { IT: 0, DEV: 3, QA: 0, PM: 0, CS: 0, ENT: 1 },
      },
      {
        text: 'QA team embedded within a SaaS product company',
        weights: { IT: 0, DEV: 1, QA: 3, PM: 0, CS: 0, ENT: 0 },
      },
      {
        text: 'A cross-functional team where I own delivery coordination',
        weights: { IT: 0, DEV: 0, QA: 0, PM: 3, CS: 1, ENT: 0 },
      },
      {
        text: 'Customer success or training team at a B2B SaaS company',
        weights: { IT: 1, DEV: 0, QA: 0, PM: 0, CS: 3, ENT: 0 },
      },
      {
        text: 'Solo or micro-team running a bootstrapped product or freelance practice',
        weights: { IT: 0, DEV: 1, QA: 0, PM: 1, CS: 0, ENT: 3 },
      },
    ],
  },
  {
    id: 'q9',
    text: 'Your relationship with deadlines and structure is best described as...',
    options: [
      {
        text: 'I thrive on structure — clear SLAs and checklists keep me sharp',
        weights: { IT: 3, DEV: 0, QA: 2, PM: 1, CS: 0, ENT: 0 },
      },
      {
        text: 'I meet deadlines but work best in long uninterrupted focus blocks',
        weights: { IT: 0, DEV: 3, QA: 1, PM: 0, CS: 0, ENT: 1 },
      },
      {
        text: 'I build quality gates and test plans so nothing ships without my sign-off',
        weights: { IT: 0, DEV: 0, QA: 3, PM: 1, CS: 0, ENT: 0 },
      },
      {
        text: 'I set the deadlines, track them, and flag risk early to leadership',
        weights: { IT: 0, DEV: 0, QA: 0, PM: 3, CS: 0, ENT: 1 },
      },
      {
        text: 'I use deadlines to structure customer communication and manage expectations',
        weights: { IT: 0, DEV: 0, QA: 0, PM: 1, CS: 3, ENT: 0 },
      },
      {
        text: 'I set my own — I\'m accountable to customers and revenue, not a manager',
        weights: { IT: 0, DEV: 1, QA: 0, PM: 0, CS: 0, ENT: 3 },
      },
    ],
  },
  {
    id: 'q10',
    text: 'What kind of feedback do you most enjoy giving to others?',
    options: [
      {
        text: '"Here\'s exactly how to fix that configuration — step by step"',
        weights: { IT: 3, DEV: 0, QA: 0, PM: 0, CS: 2, ENT: 0 },
      },
      {
        text: '"Your function on line 42 has a side effect — here\'s a cleaner approach"',
        weights: { IT: 0, DEV: 3, QA: 2, PM: 0, CS: 0, ENT: 0 },
      },
      {
        text: '"This feature failed three test scenarios — here are the reproduction steps"',
        weights: { IT: 0, DEV: 1, QA: 3, PM: 0, CS: 0, ENT: 0 },
      },
      {
        text: '"The timeline needs adjusting because of this upstream dependency"',
        weights: { IT: 0, DEV: 0, QA: 0, PM: 3, CS: 1, ENT: 1 },
      },
      {
        text: '"Here\'s a clearer way to explain this to your users or customers"',
        weights: { IT: 1, DEV: 0, QA: 0, PM: 1, CS: 3, ENT: 0 },
      },
      {
        text: '"Here\'s why your product isn\'t gaining traction — and what I\'d change"',
        weights: { IT: 0, DEV: 1, QA: 0, PM: 1, CS: 0, ENT: 3 },
      },
    ],
  },
  {
    id: 'q11',
    text: 'What motivates you the most at the end of a productive day?',
    options: [
      {
        text: 'Knowing someone\'s problem completely disappeared because of my help',
        weights: { IT: 2, DEV: 0, QA: 0, PM: 0, CS: 3, ENT: 0 },
      },
      {
        text: 'Shipping a feature I designed, built, and tested myself',
        weights: { IT: 0, DEV: 3, QA: 0, PM: 0, CS: 0, ENT: 2 },
      },
      {
        text: 'Catching a critical bug before it ever reached a real user',
        weights: { IT: 1, DEV: 0, QA: 3, PM: 0, CS: 0, ENT: 0 },
      },
      {
        text: 'Delivering a complex project milestone on time and under budget',
        weights: { IT: 0, DEV: 0, QA: 0, PM: 3, CS: 0, ENT: 1 },
      },
      {
        text: 'Watching someone\'s face light up during a training session',
        weights: { IT: 1, DEV: 0, QA: 0, PM: 0, CS: 3, ENT: 0 },
      },
      {
        text: 'Seeing a new sign-up or revenue notification from something I built',
        weights: { IT: 0, DEV: 1, QA: 0, PM: 0, CS: 0, ENT: 3 },
      },
    ],
  },
  {
    id: 'q12',
    text: 'Which tool or skill would you most like to master next?',
    options: [
      {
        text: 'ServiceNow, Active Directory, or Intune for device management',
        weights: { IT: 3, DEV: 0, QA: 0, PM: 0, CS: 1, ENT: 0 },
      },
      {
        text: 'A backend framework (Rails, FastAPI, Node) plus Git and CI/CD',
        weights: { IT: 0, DEV: 3, QA: 1, PM: 0, CS: 0, ENT: 1 },
      },
      {
        text: 'Playwright, Cypress, or k6 for end-to-end and performance testing',
        weights: { IT: 0, DEV: 1, QA: 3, PM: 0, CS: 0, ENT: 0 },
      },
      {
        text: 'Jira Advanced Roadmaps, Notion, or Smartsheet for portfolio management',
        weights: { IT: 0, DEV: 0, QA: 0, PM: 3, CS: 1, ENT: 0 },
      },
      {
        text: 'An LMS platform, Gainsight, or Intercom for customer engagement',
        weights: { IT: 0, DEV: 0, QA: 0, PM: 0, CS: 3, ENT: 0 },
      },
      {
        text: 'Stripe, no-code tools, and a domain + hosting stack for launching products',
        weights: { IT: 0, DEV: 1, QA: 0, PM: 0, CS: 0, ENT: 3 },
      },
    ],
  },
];
