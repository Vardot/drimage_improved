@regression @any @media @drimage
Feature: Drimage - Responsive image formatter - Front-end rendering
      As a site visitor
      I want images rendered by Drimage to appear as responsive, lazy images
      So that pages stay fast and images fit their container on any screen.

  @check @local @development @staging @production
  Scenario: Check that a Drimage image renders its responsive container and image on the homepage
    Given I am an anonymous user
     When I go to homepage
     Then the drimage images should be rendered
      And the drimage images should be loaded

  # Issue #3639155. The next card of a slider shows only its edge. Its image has to
  # load too, or that edge stays empty until the visitor moves the slider.
  @check @local @development
  Scenario: Check that a Drimage image loads when only its edge shows
    Given I am an anonymous user
     When I go to the homepage with only the edge of the first drimage image showing
     Then the drimage image at the edge should be loaded

  # Images load as they come on the screen. On paper every image is needed at once.
  @check @local @development
  Scenario: Check that a Drimage image below the screen loads when the visitor prints the page
    Given I am an anonymous user
     When I print the homepage with the first drimage image below the screen
     Then the drimage image below the screen should be loaded

  @check @local @development @staging @production
  Scenario: Check that a Drimage image ships a no-JavaScript fallback image
    Given I am an anonymous user
     When I go to homepage
     Then the drimage images should have a noscript fallback

  @check @local @development @staging @production @webp-on
  Scenario: Check that a Drimage image offers a WebP source when core WebP is enabled
    Given I am an anonymous user
     When I go to homepage
     Then the drimage images should offer webp

  @check @local @development @staging @production @webp-off
  Scenario: Check that a Drimage image offers no WebP source when core WebP is disabled
    Given I am an anonymous user
     When I go to homepage
     Then the drimage images should be rendered
      And "[data-drimage_improved] picture source[type='image/webp']" should not be attached within 2 seconds
