'use strict';

// Steps for the images of a page that the visitor prints.
//
// "the drimage images should be loaded" scrolls every image into view, and that
// loads the image too, so it can not be used here.

const { When, Then } = require('@cucumber/cucumber');
const assert = require('assert');

/**
 * Prints the homepage while the first drimage image is far below the screen.
 *
 * Example #1: When I print the homepage with the first drimage image below the screen
 */
When(
  /^I print the homepage with the first drimage image below the screen$/,
  async function () {
    // Runs before the Drupal behaviors, so the module meets an image far below.
    await this.page.addInitScript(() => {
      document.addEventListener('DOMContentLoaded', () => {
        const space = document.createElement('div');
        space.style.height = '10000px';
        document.body.prepend(space);
      });
    });
    await this.page.goto(this.launchUrl, { waitUntil: 'load' });
    // The browser sends this event before it prints.
    await this.page.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
  },
);

/**
 * Checks that the image below the screen is a real image, not the placeholder.
 *
 * Example #1: Then the drimage image below the screen should be loaded
 */
Then(/^the drimage image below the screen should be loaded$/, async function () {
  const loaded = await this.page
    .waitForFunction(
      () => {
        const image = document.querySelector('.drimage img');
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
  assert.ok(loaded, 'The image below the screen is still the placeholder.');
});
