# Tech Career Path Quiz

A 12-question weighted quiz that helps people discover their best-fit tech career path. Built with Vite + vanilla JavaScript, styled with a custom CSS design system, and deployable to Firebase Hosting.

## Career paths

| Key | Role |
|-----|------|
| IT  | IT Support / Help Desk |
| DEV | Junior Software Developer |
| QA  | QA / Automation Engineer |
| PM  | Technical Project Coordinator |
| CS  | Technical Trainer / Customer Success |
| ENT | Entrepreneur / Freelance Builder |

---

## Project structure

```
tech-career-quiz/
├── public/
│   └── favicon.svg
├── src/
│   ├── data/
│   │   ├── questions.js        # 12 questions with weighted answer options
│   │   └── careers.js          # Career metadata (title, why it fits, steps…)
│   ├── quiz/
│   │   ├── scoring.js          # Pure scoring functions (tallyScores, deriveResult)
│   │   ├── scoring.test.js     # Vitest unit tests — 100% coverage
│   │   └── ui.js               # DOM rendering and event handling
│   ├── styles/
│   │   └── main.css            # Design system + all component styles
│   └── main.js                 # App entry point
├── tests/
│   └── quiz.spec.js            # Playwright E2E tests
├── .firebaserc                 # Firebase project alias
├── firebase.json               # Hosting config (SPA rewrite + security headers)
├── playwright.config.js
└── vite.config.js              # Vite + Vitest config
```

---

## Local development

### 1. Install dependencies

```bash
npm install
```

### 2. Start the dev server

```bash
npm run dev
# → http://localhost:5173
```

---

## Testing

### Unit tests (Vitest — business logic)

```bash
npm test                  # run once
npm run test:watch        # watch mode
npm run test:coverage     # coverage report (enforced at 100% for scoring.js)
```

Coverage is enforced at **100%** for `src/quiz/scoring.js`. The threshold is configured in `vite.config.js` under `test.coverage.thresholds`.

### E2E tests (Playwright — UI automation)

```bash
# Install browsers the first time
npx playwright install

# Run all E2E tests (starts the dev server automatically)
npm run test:e2e

# Interactive UI mode (great for debugging)
npm run test:e2e:ui
```

Playwright runs tests across Chromium, Firefox, and a mobile Safari (iPhone 14) viewport.

---

## Customising questions and results

**To edit a question or answer:**
Open `src/data/questions.js`. Each option has a `weights` object mapping category keys to point values (0–3).

**To add a new career path:**
1. Add the key to `CATEGORY_KEYS` in `src/data/careers.js`
2. Add a `Career` object to the `careers` map in the same file
3. Add the key to every question's `weights` object in `src/data/questions.js`
4. Update `scoring.test.js` to cover the new category

---

## Firebase deployment

### 1. Create a Firebase project

1. Go to [console.firebase.google.com](https://console.firebase.google.com)
2. Create a new project (or use an existing one)
3. Enable **Hosting** in the console

### 2. Install the Firebase CLI

```bash
npm install -g firebase-tools
firebase login
```

### 3. Link the project

Open `.firebaserc` and replace `your-firebase-project-id` with your actual project ID:

```json
{
  "projects": {
    "default": "your-actual-project-id"
  }
}
```

### 4. Build and deploy

```bash
npm run build
firebase deploy --only hosting
```

Your app will be live at `https://your-project-id.web.app`.
