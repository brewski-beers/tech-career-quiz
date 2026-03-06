/**
 * UI module — all DOM rendering and event handling.
 *
 * Architecture:
 *   - Pure state object drives every render (no hidden DOM state).
 *   - Each screen is a dedicated render function.
 *   - Animations are handled by swapping CSS classes; the progress bar
 *     uses a one-frame rAF trick so the CSS width transition fires correctly
 *     even though the element is freshly created each render.
 *   - Firebase save is a fire-and-forget dynamic import so it never blocks UX.
 */

import { questions } from '../data/questions.js';
import { careers } from '../data/careers.js';
import { scoreQuiz } from './scoring.js';

// ---------------------------------------------------------------------------
// State
// ---------------------------------------------------------------------------

/** @type {{ screen: string, currentIndex: number, answers: Record<string, number>, direction: string, result: object|null }} */
let state = {
  screen: 'welcome',   // 'welcome' | 'question' | 'results'
  currentIndex: 0,
  answers: {},         // { q1: 2, q2: 0, … }
  direction: 'forward',
  result: null,
};

const app = () => document.getElementById('app');

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/** Bootstrap the app — call once from main.js. */
export function render() {
  switch (state.screen) {
    case 'welcome':  renderWelcome();  break;
    case 'question': renderQuestion(); break;
    case 'results':  renderResults();  break;
    default:         renderWelcome();
  }
}

// ---------------------------------------------------------------------------
// Welcome screen
// ---------------------------------------------------------------------------

function renderWelcome() {
  app().innerHTML = `
    <div class="card welcome animate-fade-in">
      <div class="welcome__badge">Career Discovery</div>

      <h1 class="welcome__title">Find Your Tech Career Path</h1>

      <p class="welcome__subtitle">
        Answer 12 questions to discover which tech role aligns with your strengths,
        work style, and what genuinely energises you.
      </p>

      <div class="welcome__meta">
        <div class="welcome__meta-item">
          <span class="welcome__meta-value">12</span>
          <span class="welcome__meta-label">Questions</span>
        </div>
        <div class="welcome__meta-item">
          <span class="welcome__meta-value">~3</span>
          <span class="welcome__meta-label">Minutes</span>
        </div>
        <div class="welcome__meta-item">
          <span class="welcome__meta-value">6</span>
          <span class="welcome__meta-label">Career Paths</span>
        </div>
      </div>

      <button class="btn btn--primary btn--lg" id="start-btn">
        Start the Quiz
      </button>
    </div>
  `;

  document.getElementById('start-btn').addEventListener('click', () => {
    state.screen = 'question';
    state.currentIndex = 0;
    state.direction = 'forward';
    render();
  });
}

// ---------------------------------------------------------------------------
// Question screen
// ---------------------------------------------------------------------------

function renderQuestion() {
  const q = questions[state.currentIndex];
  const total = questions.length;
  const targetPct = Math.round(((state.currentIndex + 1) / total) * 100);
  const selected = state.answers[q.id] ?? null;
  const isFirst = state.currentIndex === 0;
  const isLast = state.currentIndex === total - 1;
  const animClass = state.direction === 'forward'
    ? 'animate-slide-right'
    : 'animate-slide-left';

  app().innerHTML = `
    <div class="card ${animClass}" data-question-id="${q.id}">

      <div class="progress">
        <div class="progress__header">
          <span class="progress__label">Progress</span>
          <span class="progress__count">${state.currentIndex + 1} / ${total}</span>
        </div>
        <div
          class="progress__track"
          role="progressbar"
          aria-valuenow="${state.currentIndex + 1}"
          aria-valuemin="1"
          aria-valuemax="${total}"
          aria-label="Question ${state.currentIndex + 1} of ${total}"
        >
          <div class="progress__fill" style="width: 0%" data-target="${targetPct}%"></div>
        </div>
      </div>

      <p class="question__number">Question ${state.currentIndex + 1}</p>
      <h2 class="question__text">${escHtml(q.text)}</h2>

      <div class="options" role="radiogroup" aria-label="${escHtml(q.text)}">
        ${q.options.map((opt, i) => `
          <button
            class="option${selected === i ? ' option--selected' : ''}"
            data-index="${i}"
            role="radio"
            aria-checked="${selected === i}"
            type="button"
          >
            <span class="option__marker" aria-hidden="true"></span>
            <span class="option__text">${escHtml(opt.text)}</span>
          </button>
        `).join('')}
      </div>

      <div class="nav${isFirst ? ' nav--end' : ''}">
        ${!isFirst
          ? `<button class="btn btn--ghost" id="back-btn" type="button">&#8592; Back</button>`
          : ''}
        <button
          class="btn btn--primary"
          id="next-btn"
          type="button"
          ${selected === null ? 'disabled' : ''}
        >
          ${isLast ? 'See My Results &#8594;' : 'Next &#8594;'}
        </button>
      </div>

    </div>
  `;

  // Animate progress bar (one rAF so the CSS transition fires on the new element).
  requestAnimationFrame(() => {
    const fill = document.querySelector('.progress__fill');
    if (fill) fill.style.width = fill.dataset.target;
  });

  // Option selection
  app().querySelectorAll('.option').forEach(btn => {
    btn.addEventListener('click', () => {
      state.answers[q.id] = parseInt(btn.dataset.index, 10);
      render();
    });
  });

  // Back
  const backBtn = document.getElementById('back-btn');
  if (backBtn) {
    backBtn.addEventListener('click', () => {
      state.currentIndex--;
      state.direction = 'backward';
      render();
    });
  }

  // Next / Submit
  document.getElementById('next-btn').addEventListener('click', () => {
    if (isLast) {
      state.result = scoreQuiz(state.answers);
      state.screen = 'results';
      state.direction = 'forward';
      render();
    } else {
      state.currentIndex++;
      state.direction = 'forward';
      render();
    }
  });
}

// ---------------------------------------------------------------------------
// Results screen
// ---------------------------------------------------------------------------

function renderResults() {
  const { primary, secondary, isBlended } = state.result;
  const career = careers[primary];
  const secondaryCareer = careers[secondary];

  const adjacentHTML = career.adjacentPaths
    .map(key => `<span class="results__adjacent-tag">${escHtml(careers[key].title)}</span>`)
    .join('');

  const listItems = arr =>
    arr.map(item => `<li>${escHtml(item)}</li>`).join('');

  app().innerHTML = `
    <div class="card animate-fade-in">

      <div class="results__header">
        <div class="results__tag">Your Result</div>
        <h2 class="results__title">${escHtml(career.title)}</h2>
        <p class="results__tagline">${escHtml(career.tagline)}</p>
      </div>

      ${isBlended
        ? `<div class="results__blended-note">
             You also scored strongly in
             <strong>${escHtml(secondaryCareer.title)}</strong> —
             you're a natural fit where these two roles overlap.
           </div>`
        : `<div class="results__secondary">
             <div class="results__secondary-label">Runner-up</div>
             <div class="results__secondary-title">${escHtml(secondaryCareer.title)}</div>
           </div>`
      }

      <div class="results__section">
        <div class="results__section-title">Why it fits you</div>
        <p>${escHtml(career.whyFits)}</p>
      </div>

      <div class="divider"></div>

      <div class="results__section">
        <div class="results__section-title">Typical work</div>
        <ul class="results__list">${listItems(career.typicalWork)}</ul>
      </div>

      <div class="divider"></div>

      <div class="results__section">
        <div class="results__section-title">Entry roles to look for</div>
        <ul class="results__list">${listItems(career.entryRoles)}</ul>
      </div>

      <div class="divider"></div>

      <div class="results__section">
        <div class="results__section-title">First steps to take</div>
        <ul class="results__list">${listItems(career.firstSteps)}</ul>
      </div>

      <div class="divider"></div>

      <div class="results__section">
        <div class="results__section-title">Adjacent paths worth exploring</div>
        <div class="results__adjacent">${adjacentHTML}</div>
      </div>

      <div class="divider"></div>

      <button class="btn btn--ghost btn--full" id="retake-btn" type="button">
        &#8617; Retake the Quiz
      </button>

    </div>
  `;

  document.getElementById('retake-btn').addEventListener('click', () => {
    state = {
      screen: 'welcome',
      currentIndex: 0,
      answers: {},
      direction: 'forward',
      result: null,
    };
    render();
  });
}

// ---------------------------------------------------------------------------
// Utility
// ---------------------------------------------------------------------------

/**
 * Minimal HTML escaping for user-visible strings interpolated into innerHTML.
 * Covers the characters that matter in an attribute-free text context.
 *
 * @param {string} str
 * @returns {string}
 */
function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
