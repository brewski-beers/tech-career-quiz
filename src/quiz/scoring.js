/**
 * Scoring module — pure functions, fully unit-testable.
 *
 * Pipeline:
 *   answers  →  tallyScores()  →  deriveResult()
 *
 * Or use the convenience wrapper:
 *   answers  →  scoreQuiz()
 */

import { questions } from '../data/questions.js';
import { CATEGORY_KEYS } from '../data/careers.js';

/**
 * Threshold: if secondary score is this fraction of primary or higher,
 * the result is considered "blended" (two strong matches).
 */
export const BLEND_THRESHOLD = 0.85;

/**
 * Accumulate weighted scores from a map of answers.
 *
 * @param {Record<string, number>} answers
 *   e.g. { q1: 2, q2: 0, q3: 5 }  (questionId → chosen option index)
 *
 * @returns {Record<string, number>}
 *   e.g. { IT: 4, DEV: 18, QA: 6, PM: 2, CS: 1, ENT: 9 }
 */
export function tallyScores(answers) {
  // Initialise every category to zero so the return shape is always complete.
  const totals = Object.fromEntries(CATEGORY_KEYS.map(k => [k, 0]));

  for (const [qId, optionIndex] of Object.entries(answers)) {
    const question = questions.find(q => q.id === qId);
    if (!question) continue; // unknown question id — skip gracefully

    const option = question.options[optionIndex];
    if (!option) continue; // out-of-range index — skip gracefully

    for (const [cat, pts] of Object.entries(option.weights)) {
      if (cat in totals) {
        totals[cat] += pts;
      }
    }
  }

  return totals;
}

/**
 * Derive the primary and secondary result from a scores map.
 *
 * @param {Record<string, number>} scores   Output of tallyScores().
 *
 * @returns {{
 *   primary:    string,   // category key with highest score
 *   secondary:  string,   // category key with second-highest score
 *   isBlended:  boolean,  // true if the gap between 1st and 2nd is small
 *   scores:     Record<string, number>
 * }}
 */
export function deriveResult(scores) {
  // Sort descending by score value.
  const sorted = Object.entries(scores).sort(([, a], [, b]) => b - a);

  const [primaryKey, primaryScore] = sorted[0];
  const [secondaryKey, secondaryScore] = sorted[1];

  // Only flag as blended when there is a meaningful score to compare against.
  const isBlended =
    primaryScore > 0 && secondaryScore / primaryScore >= BLEND_THRESHOLD;

  return {
    primary: primaryKey,
    secondary: secondaryKey,
    isBlended,
    scores,
  };
}

/**
 * Convenience wrapper: run the full scoring pipeline in one call.
 *
 * @param {Record<string, number>} answers
 * @returns {ReturnType<typeof deriveResult>}
 */
export function scoreQuiz(answers) {
  return deriveResult(tallyScores(answers));
}
