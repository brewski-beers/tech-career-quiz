/**
 * Playwright E2E test suite — Tech Career Path Quiz.
 *
 * BDD-style: tests are written as user-observable behaviours.
 *
 * Coverage areas:
 *   - Welcome screen
 *   - Question navigation (forward, backward)
 *   - Answer selection and persistence
 *   - Progress bar advancement
 *   - Next button gating (disabled until an option is selected)
 *   - Final results screen content
 *   - Retake flow
 *   - Accessibility (keyboard navigation, ARIA attributes)
 *   - Mobile viewport behaviour
 *
 * Run:  npm run test:e2e
 */

import { test, expect } from '@playwright/test';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/**
 * Answer every question by clicking the option at `optionIndex` (0-based)
 * and then clicking the Next / See My Results button.
 *
 * @param {import('@playwright/test').Page} page
 * @param {number} [optionIndex=0]
 */
async function completeQuiz(page, optionIndex = 0) {
  for (let i = 0; i < 12; i++) {
    await page.locator('.option').nth(optionIndex).click();
    await page.locator('#next-btn').click();
  }
}

/**
 * Start the quiz from the welcome screen.
 * @param {import('@playwright/test').Page} page
 */
async function startQuiz(page) {
  await page.locator('#start-btn').click();
}

// ---------------------------------------------------------------------------
// Welcome screen
// ---------------------------------------------------------------------------

test.describe('Welcome screen', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('displays the quiz title and call-to-action button', async ({ page }) => {
    await expect(page.locator('.welcome__title')).toBeVisible();
    await expect(page.locator('#start-btn')).toBeVisible();
  });

  test('shows the three meta stats (12 questions, ~3 minutes, 6 paths)', async ({ page }) => {
    const values = page.locator('.welcome__meta-value');
    await expect(values).toHaveCount(3);
    await expect(values.nth(0)).toHaveText('12');
    await expect(values.nth(1)).toHaveText('~3');
    await expect(values.nth(2)).toHaveText('6');
  });

  test('clicking Start navigates to the first question', async ({ page }) => {
    await startQuiz(page);

    await expect(page.locator('.question__number')).toHaveText('Question 1');
  });
});

// ---------------------------------------------------------------------------
// Question screen — initial state
// ---------------------------------------------------------------------------

test.describe('Question screen — initial state', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await startQuiz(page);
  });

  test('shows a progress bar with aria attributes', async ({ page }) => {
    const bar = page.locator('.progress__track');
    await expect(bar).toHaveAttribute('role', 'progressbar');
    await expect(bar).toHaveAttribute('aria-valuenow', '1');
    await expect(bar).toHaveAttribute('aria-valuemin', '1');
    await expect(bar).toHaveAttribute('aria-valuemax', '12');
  });

  test('shows the question text and six answer options', async ({ page }) => {
    await expect(page.locator('.question__text')).toBeVisible();
    await expect(page.locator('.option')).toHaveCount(6);
  });

  test('the Next button is disabled before any option is selected', async ({ page }) => {
    await expect(page.locator('#next-btn')).toBeDisabled();
  });

  test('the Back button is hidden on the first question', async ({ page }) => {
    await expect(page.locator('#back-btn')).toHaveCount(0);
  });
});

// ---------------------------------------------------------------------------
// Option selection
// ---------------------------------------------------------------------------

test.describe('Option selection', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await startQuiz(page);
  });

  test('clicking an option marks it as selected', async ({ page }) => {
    const option = page.locator('.option').first();
    await option.click();

    await expect(option).toHaveClass(/option--selected/);
    await expect(option).toHaveAttribute('aria-checked', 'true');
  });

  test('selecting an option enables the Next button', async ({ page }) => {
    await page.locator('.option').first().click();

    await expect(page.locator('#next-btn')).toBeEnabled();
  });

  test('selecting a different option deselects the previous one', async ({ page }) => {
    await page.locator('.option').nth(0).click();
    await page.locator('.option').nth(1).click();

    await expect(page.locator('.option').nth(0)).not.toHaveClass(/option--selected/);
    await expect(page.locator('.option').nth(1)).toHaveClass(/option--selected/);
  });

  test('only one option can be selected at a time', async ({ page }) => {
    await page.locator('.option').nth(2).click();
    await page.locator('.option').nth(4).click();

    const selected = page.locator('.option--selected');
    await expect(selected).toHaveCount(1);
  });
});

// ---------------------------------------------------------------------------
// Forward navigation
// ---------------------------------------------------------------------------

test.describe('Forward navigation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await startQuiz(page);
  });

  test('clicking Next on Q1 advances to Q2', async ({ page }) => {
    await page.locator('.option').first().click();
    await page.locator('#next-btn').click();

    await expect(page.locator('.question__number')).toHaveText('Question 2');
  });

  test('progress bar counter advances on each question', async ({ page }) => {
    await expect(page.locator('.progress__count')).toHaveText('1 / 12');

    await page.locator('.option').first().click();
    await page.locator('#next-btn').click();

    await expect(page.locator('.progress__count')).toHaveText('2 / 12');
  });

  test('the aria-valuenow on the progress track increments on each question', async ({ page }) => {
    await page.locator('.option').first().click();
    await page.locator('#next-btn').click();

    await expect(page.locator('.progress__track')).toHaveAttribute('aria-valuenow', '2');
  });

  test('the last question shows "See My Results" instead of "Next"', async ({ page }) => {
    // Navigate to Q12.
    for (let i = 0; i < 11; i++) {
      await page.locator('.option').first().click();
      await page.locator('#next-btn').click();
    }

    await expect(page.locator('#next-btn')).toContainText('See My Results');
  });
});

// ---------------------------------------------------------------------------
// Backward navigation
// ---------------------------------------------------------------------------

test.describe('Backward navigation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await startQuiz(page);
    // Advance to Q2.
    await page.locator('.option').first().click();
    await page.locator('#next-btn').click();
  });

  test('the Back button is visible from Q2 onwards', async ({ page }) => {
    await expect(page.locator('#back-btn')).toBeVisible();
  });

  test('clicking Back returns to the previous question', async ({ page }) => {
    await page.locator('#back-btn').click();

    await expect(page.locator('.question__number')).toHaveText('Question 1');
  });

  test('the previously selected answer is remembered after navigating back', async ({ page }) => {
    // On Q2, select option 3.
    await page.locator('.option').nth(3).click();
    // Go back to Q1.
    await page.locator('#back-btn').click();
    // Go forward again to Q2.
    await page.locator('.option').first().click(); // Q1 already answered — re-select
    await page.locator('#next-btn').click();

    // Option 3 should still be selected on Q2.
    await expect(page.locator('.option').nth(3)).toHaveClass(/option--selected/);
  });

  test('Back is hidden again after returning to Q1', async ({ page }) => {
    await page.locator('#back-btn').click();

    await expect(page.locator('#back-btn')).toHaveCount(0);
  });
});

// ---------------------------------------------------------------------------
// Results screen
// ---------------------------------------------------------------------------

test.describe('Results screen', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await startQuiz(page);
    await completeQuiz(page, 0); // answer all questions with option 0
  });

  test('displays the results tag, a career title, and a tagline', async ({ page }) => {
    await expect(page.locator('.results__tag')).toBeVisible();
    await expect(page.locator('.results__title')).toBeVisible();
    await expect(page.locator('.results__tagline')).toBeVisible();
  });

  test('shows the "Why it fits you" section with non-empty text', async ({ page }) => {
    const section = page.locator('.results__section').first();
    await expect(section).toContainText('Why it fits you');
    const text = await section.locator('p').textContent();
    expect(text.trim().length).toBeGreaterThan(20);
  });

  test('shows the "Typical work" list with at least one item', async ({ page }) => {
    const lists = page.locator('.results__list');
    await expect(lists.first()).toBeVisible();
    const items = lists.first().locator('li');
    await expect(items).not.toHaveCount(0);
  });

  test('shows the "Entry roles" section', async ({ page }) => {
    await expect(
      page.locator('.results__section').filter({ hasText: 'Entry roles to look for' })
    ).toBeVisible();
  });

  test('shows the "First steps" section', async ({ page }) => {
    await expect(
      page.locator('.results__section').filter({ hasText: 'First steps to take' })
    ).toBeVisible();
  });

  test('shows adjacent career path tags', async ({ page }) => {
    const tags = page.locator('.results__adjacent-tag');
    await expect(tags).not.toHaveCount(0);
  });

  test('shows a secondary or blended career result', async ({ page }) => {
    // Either a runner-up card OR a blended note must be visible.
    // Use locator.or() so Playwright auto-retries until one resolves.
    const resultVariant = page
      .locator('.results__secondary')
      .or(page.locator('.results__blended-note'));
    await expect(resultVariant.first()).toBeVisible();
  });

  test('Retake button returns to the welcome screen', async ({ page }) => {
    await page.locator('#retake-btn').click();

    await expect(page.locator('.welcome__title')).toBeVisible();
    await expect(page.locator('#start-btn')).toBeVisible();
  });
});

// ---------------------------------------------------------------------------
// Full retake flow
// ---------------------------------------------------------------------------

test.describe('Retake flow', () => {
  test('completing the quiz a second time still shows a valid result', async ({ page }) => {
    await page.goto('/');
    await startQuiz(page);
    await completeQuiz(page, 0);

    // Retake.
    await page.locator('#retake-btn').click();
    await startQuiz(page);
    await completeQuiz(page, 1); // different answers

    await expect(page.locator('.results__title')).toBeVisible();
  });

  test('answers are reset after retake — first question shows no pre-selected option', async ({ page }) => {
    await page.goto('/');
    await startQuiz(page);
    await completeQuiz(page, 2);

    await page.locator('#retake-btn').click();
    await startQuiz(page);

    const selected = page.locator('.option--selected');
    await expect(selected).toHaveCount(0);
  });
});

// ---------------------------------------------------------------------------
// Keyboard accessibility
// Skipped on mobile-safari: iOS touch devices do not support programmatic
// focus() + keyboard events in the same way as desktop browsers.
// ---------------------------------------------------------------------------

test.describe('Keyboard accessibility', () => {
  test.skip(({ browserName, isMobile }) => isMobile || browserName === 'webkit',
    'Keyboard navigation is a desktop-only interaction');

  test('the Start button is reachable and activatable via keyboard', async ({ page }) => {
    await page.goto('/');
    await page.locator('#start-btn').focus();
    await page.keyboard.press('Enter');

    await expect(page.locator('.question__number')).toBeVisible();
  });

  test('answer options are focusable and selectable via keyboard', async ({ page }) => {
    await page.goto('/');
    await startQuiz(page);

    const firstOption = page.locator('.option').first();
    await firstOption.focus();
    await page.keyboard.press('Enter');

    await expect(firstOption).toHaveClass(/option--selected/);
  });
});

// ---------------------------------------------------------------------------
// Mobile viewport
// ---------------------------------------------------------------------------

test.describe('Mobile viewport', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('welcome screen renders correctly on a mobile viewport', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('.welcome__title')).toBeVisible();
    await expect(page.locator('#start-btn')).toBeVisible();
  });

  test('question screen is fully usable on a mobile viewport', async ({ page }) => {
    await page.goto('/');
    await startQuiz(page);

    await expect(page.locator('.question__text')).toBeVisible();
    await expect(page.locator('.option').first()).toBeVisible();

    await page.locator('.option').first().click();
    await expect(page.locator('#next-btn')).toBeEnabled();
  });

  test('results screen is readable on a mobile viewport', async ({ page }) => {
    await page.goto('/');
    await startQuiz(page);
    await completeQuiz(page, 0);

    await expect(page.locator('.results__title')).toBeVisible();
    await expect(page.locator('#retake-btn')).toBeVisible();
  });
});
