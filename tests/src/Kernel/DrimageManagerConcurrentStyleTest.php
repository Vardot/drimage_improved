<?php

declare(strict_types=1);

namespace Drupal\Tests\drimage_improved\Kernel;

use Drupal\image\Entity\ImageStyle;
use Drupal\image\ImageStyleInterface;
use Drupal\KernelTests\KernelTestBase;

/**
 * Tests a Drimage style that another request creates at the same moment.
 *
 * Regression test for #3639154: Drupal 11.5 remembers in its static cache that a
 * style is missing, so the style of the other request was never found and the
 * image answered 500.
 *
 * @group drimage_improved
 */
class DrimageManagerConcurrentStyleTest extends KernelTestBase {

  /**
   * {@inheritdoc}
   */
  protected static $modules = [
    'system', 'user', 'file', 'image', 'crop', 'focal_point', 'drimage_improved',
  ];

  /**
   * {@inheritdoc}
   */
  protected function setUp(): void {
    parent::setUp();
    $this->installConfig(['image', 'focal_point', 'drimage_improved']);
  }

  /**
   * The style of the other request is used.
   */
  public function testStyleCreatedByAnotherRequest(): void {
    $name = 'drimage_improved_focal_320_180';
    $this->assertNull(ImageStyle::load($name));
    // Another request saves the style: the static cache of this one stays.
    $data = ImageStyle::create(['name' => $name, 'label' => $name])->toArray();
    $this->config('image.style.' . $name)->setData($data)->save();

    $style = $this->container->get('drimage_improved.manager')->createDrimageStyle([320, 180]);
    $this->assertInstanceOf(ImageStyleInterface::class, $style);
    $this->assertSame($name, $style->id());
  }

}
