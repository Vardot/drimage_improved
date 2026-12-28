'use strict';

// Steps for an image that shows only its edge, like the next card of a slider
// (issue #3639155).
//
// "the drimage images should be loaded" scrolls every image into view, and that
// also scrolls a clipped box, so it can not be used here.

const { When, Then } = require('@cucumber/cucumber');
const assert = require('assert');

/**
 * Opens the homepage with 5% of the width of the first drimage image showing.
 *
 * Example #1: When I go to the homepage with only the edge of the first drimage image showing
 */
When(
  /^I go to the homepage with only the edge of the first drimage image showing$/,
  async function () {
    // Runs before the Drupal behaviors, so the module meets the clipped image.
    await this.page.addInitScript(() => {
      document.addEventListener('DOMContentLoaded', () => {
        // A narrow box that hides the rest of a wide card.
        const box = document.createElement('div');
        box.id = 'drimage-edge';
        box.style.cssText =
          'position: fixed; z-index: 9999; top: 0; left: 0; width: 20px; height: 300px; overflow: hidden;';
        const card = document.createElement('div');
        card.style.cssText = 'width: 400px; height: 300px;';
        card.append(document.querySelector('.drimage'));
        box.append(card);
        document.body.append(box);
      });
    });
    await this.page.goto(this.launchUrl, { waitUntil: 'load' });
  },
);

/**
 * Checks that the image whose edge shows is a real image, not the placeholder.
 *
 * Example #1: Then the drimage image at the edge should be loaded
 */
Then(/^the drimage image at the edge should be loaded$/, async function () {
  const loaded = await this.page
    .waitForFunction(
      () => {
        const image = document.querySelector('#drimage-edge img');
        return (
          image && image.complete && image.naturalWidth > 0 && !image.currentSrc.startsWith('data:')
        );
      },
      null,
      { timeout: 10000 },
    )
    .then(
      () => true,
      () => false,
    );
  assert.ok(loaded, 'The image whose edge shows is still the placeholder.');
});
