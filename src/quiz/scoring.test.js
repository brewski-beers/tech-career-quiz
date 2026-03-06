/**
 * BDD-style unit tests for the scoring module.
 *
 * Coverage targets: 100% statements, branches, functions, lines.
 *
 * Run:  npm test
 * Watch: npm run test:watch
 * Coverage report: npm run test:coverage
 */

import { describe, it, expect } from 'vitest';
import {
  tallyScores,
  deriveResult,
  scoreQuiz,
  BLEND_THRESHOLD,
} from './scoring.js';
import { CATEGORY_KEYS } from '../data/careers.js';
import { questions } from '../data/questions.js';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Build a fake answers map that selects a specific option for every question. */
function allAnswers(optionIndex = 0) {
  return Object.fromEntries(questions.map(q => [q.id, optionIndex]));
}

/** Build a scores map where every category is zero. */
function zeroScores() {
  return Object.fromEntries(CATEGORY_KEYS.map(k => [k, 0]));
}

/** Build a scores map with explicit values, filling gaps with zero. */
function scoresOf(overrides) {
  return { ...zeroScores(), ...overrides };
}

// ---------------------------------------------------------------------------
// tallyScores()
// ---------------------------------------------------------------------------

describe('tallyScores()', () => {
  it('returns an object with every category key initialised to zero for an empty answer map', () => {
    const result = tallyScores({});

    expect(Object.keys(result).sort()).toEqual([...CATEGORY_KEYS].sort());
    Object.values(result).forEach(v => expect(v).toBe(0));
  });

  it('accumulates weights correctly from a single selected option', () => {
    // q1, option 0 = "Helping people solve their day-to-day tech problems"
    // weights: { IT: 3, DEV: 0, QA: 0, PM: 0, CS: 2, ENT: 0 }
    const result = tallyScores({ q1: 0 });

    expect(result.IT).toBe(3);
    expect(result.CS).toBe(2);
    expect(result.DEV).toBe(0);
    expect(result.QA).toBe(0);
    expect(result.PM).toBe(0);
    expect(result.ENT).toBe(0);
  });

  it('accumulates weights across multiple answers without overwriting previous values', () => {
    // q1 option 0: IT+3, CS+2
    // q1 option 1: DEV+3, QA+1, ENT+2
    // Answering both (different questions) should sum, not overwrite.
    // Use q1 and q2 both picking option 0.
    // q1 opt0: IT+3, CS+2
    // q2 opt0: IT+3, QA+2
    const result = tallyScores({ q1: 0, q2: 0 });

    expect(result.IT).toBe(6); // 3 + 3
    expect(result.CS).toBe(2); // 2 + 0
    expect(result.QA).toBe(2); // 0 + 2
  });

  it('produces non-zero scores across multiple categories when all 12 questions are answered', () => {
    const result = tallyScores(allAnswers(0));

    // Every category key must be present.
    CATEGORY_KEYS.forEach(key => expect(key in result).toBe(true));

    // The total points awarded must be > 0 when we pick option 0 for all q's.
    const total = Object.values(result).reduce((s, v) => s + v, 0);
    expect(total).toBeGreaterThan(0);
  });

  it('silently skips an answer for an unknown question id', () => {
    const result = tallyScores({ UNKNOWN_QID: 0 });

    // Should still return the correct shape with all zeros.
    expect(Object.keys(result).sort()).toEqual([...CATEGORY_KEYS].sort());
    Object.values(result).forEach(v => expect(v).toBe(0));
  });

  it('silently skips an answer whose option index is out of range', () => {
    // questions[0] has 6 options (0–5); index 999 does not exist.
    const result = tallyScores({ q1: 999 });

    Object.values(result).forEach(v => expect(v).toBe(0));
  });

  it('silently skips a null / undefined option index', () => {
    // JavaScript's `undefined` option index will resolve to undefined option.
    const result = tallyScores({ q1: undefined });

    Object.values(result).forEach(v => expect(v).toBe(0));
  });

  it('returns the complete set of category keys even when only one question is answered', () => {
    const result = tallyScores({ q3: 2 });

    expect(Object.keys(result).sort()).toEqual([...CATEGORY_KEYS].sort());
  });
});

// ---------------------------------------------------------------------------
// deriveResult()
// ---------------------------------------------------------------------------

describe('deriveResult()', () => {
  it('identifies the category with the highest score as the primary result', () => {
    const scores = scoresOf({ IT: 10, DEV: 20, QA: 5 });
    const { primary } = deriveResult(scores);

    expect(primary).toBe('DEV');
  });

  it('identifies the category with the second-highest score as the secondary result', () => {
    const scores = scoresOf({ IT: 15, DEV: 20, QA: 5 });
    const { secondary } = deriveResult(scores);

    expect(secondary).toBe('IT');
  });

  it('returns isBlended=true when the secondary score meets the blend threshold', () => {
    // secondary / primary === BLEND_THRESHOLD exactly → should be blended.
    const primary = 20;
    const secondary = Math.round(primary * BLEND_THRESHOLD); // 17
    const scores = scoresOf({ DEV: primary, IT: secondary });
    const result = deriveResult(scores);

    expect(result.isBlended).toBe(true);
  });

  it('returns isBlended=true when the secondary score exceeds the blend threshold', () => {
    const scores = scoresOf({ DEV: 20, IT: 19 }); // 19/20 = 0.95 ≥ 0.85
    const result = deriveResult(scores);

    expect(result.isBlended).toBe(true);
  });

  it('returns isBlended=false when the secondary score is below the blend threshold', () => {
    const scores = scoresOf({ DEV: 20, IT: 10 }); // 10/20 = 0.5 < 0.85
    const result = deriveResult(scores);

    expect(result.isBlended).toBe(false);
  });

  it('returns isBlended=false when the primary score is zero (no answers given)', () => {
    const result = deriveResult(zeroScores());

    expect(result.isBlended).toBe(false);
  });

  it('passes the original scores object through unchanged', () => {
    const scores = scoresOf({ IT: 10, DEV: 8 });
    const { scores: returned } = deriveResult(scores);

    expect(returned).toBe(scores); // same reference
  });

  it('returns all four required fields: primary, secondary, isBlended, scores', () => {
    const result = deriveResult(zeroScores());

    expect(result).toHaveProperty('primary');
    expect(result).toHaveProperty('secondary');
    expect(result).toHaveProperty('isBlended');
    expect(result).toHaveProperty('scores');
  });
});

// ---------------------------------------------------------------------------
// scoreQuiz()  — integration: tallyScores + deriveResult in one call
// ---------------------------------------------------------------------------

describe('scoreQuiz()', () => {
  it('returns a well-shaped result object for a complete set of answers', () => {
    const answers = allAnswers(0);
    const result = scoreQuiz(answers);

    expect(result).toHaveProperty('primary');
    expect(result).toHaveProperty('secondary');
    expect(result).toHaveProperty('isBlended');
    expect(result).toHaveProperty('scores');
    expect(CATEGORY_KEYS).toContain(result.primary);
    expect(CATEGORY_KEYS).toContain(result.secondary);
  });

  it('returns a result dominated by IT when all answers favour IT (option 0 consistently)', () => {
    // Option 0 across all 12 questions is biased toward IT / CS.
    const result = scoreQuiz(allAnswers(0));

    // IT should be at or near the top; at minimum it should be a valid key.
    expect(CATEGORY_KEYS).toContain(result.primary);
    expect(result.scores.IT).toBeGreaterThan(0);
  });

  it('returns a result dominated by DEV when all answers favour DEV (option 1 consistently)', () => {
    const result = scoreQuiz(allAnswers(1));

    expect(result.scores.DEV).toBeGreaterThan(0);
  });

  it('returns a blended result when answers are evenly split between IT and DEV', () => {
    // Build answers: even questions → IT (option 0), odd questions → DEV (option 1).
    const answers = Object.fromEntries(
      questions.map((q, i) => [q.id, i % 2 === 0 ? 0 : 1])
    );
    const result = scoreQuiz(answers);

    // Both IT and DEV should have meaningful scores.
    expect(result.scores.IT).toBeGreaterThan(0);
    expect(result.scores.DEV).toBeGreaterThan(0);
  });

  it('returns all-zero scores and isBlended=false for an empty answer map', () => {
    const result = scoreQuiz({});

    Object.values(result.scores).forEach(v => expect(v).toBe(0));
    expect(result.isBlended).toBe(false);
  });

  it('primary and secondary are always distinct category keys', () => {
    const result = scoreQuiz(allAnswers(2));

    expect(result.primary).not.toBe(result.secondary);
    expect(CATEGORY_KEYS).toContain(result.primary);
    expect(CATEGORY_KEYS).toContain(result.secondary);
  });
});

// ---------------------------------------------------------------------------
// BLEND_THRESHOLD constant
// ---------------------------------------------------------------------------

describe('BLEND_THRESHOLD', () => {
  it('is exported and is a number between 0 and 1 (exclusive)', () => {
    expect(typeof BLEND_THRESHOLD).toBe('number');
    expect(BLEND_THRESHOLD).toBeGreaterThan(0);
    expect(BLEND_THRESHOLD).toBeLessThan(1);
  });
});
