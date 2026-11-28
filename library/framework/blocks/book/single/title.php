<?php
/**
 * Template Name:      Biblioteca Enigmas
 * Theme URI:          https://github.com/gcamarenaprog/bibliotecaenigmas
 * Description Theme:  Sahifa theme personalized for bibliotecaenigmas.com website!
 * Author:             Guillermo Camarena
 * Author URL:         http://gcamarenaprog.com
 * Path:               /library/framework/blocks/book/single/
 * File name:          title.php
 * Description:        This file shows the header section of the single book page.
 * Date:               30-09-2026 :)
 */
?>

<?php
global $post;

$postId = $post->ID;
$fullTitle = get_the_title();
$metaTitle = getTitle($fullTitle);
$metaSubtitle = getSubtitle($fullTitle);
?>

<section>

  <!-- Title /-->
  <h1 class="tb-h1-page">
    <span class="tb-span-title">
      <?php echo $metaTitle; ?>
    </span>
  </h1>

  <!-- Subtitle /-->
  <?php if ($metaSubtitle) : ?>
    <h2 class="tb-h2">
    <span class="tb-span-title">
      <?php echo $metaSubtitle; ?>
    </span>
    </h2>
  <?php endif; ?>

</section>