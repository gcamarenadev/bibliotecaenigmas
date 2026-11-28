<?php

/**
 * Template Name:      Biblioteca Enigmas
 * Theme URI:          https://github.com/gcamarenaprog/bibliotecaenigmas
 * Description Theme:  Sahifa theme personalized for bibliotecaenigmas.com website!
 * Author:             Guillermo Camarena
 * Author URL:         http://gcamarenaprog.com
 * Path:               /library/framework/blocks/blog/single/
 * File name:          thumbnail.php
 * Description:        This file contains the image section of a blog post page.
 * Date:               19-10-2026 :)
 */

global $get_meta;
$category = get_the_category();
$cat_id = $category[0]->cat_ID;
$categoryParents = get_category_parents($cat_id);
?>

<section>

  <!-- Title -->
  <h1 class="tb-h1-page">
  <span class="tb-span-title">
    <?php the_title(); ?></span>
  </h1>

  <!-- Image -->
  <figure class="wp-caption aligncenter" style="width: 660px;">
    <a href="<?php echo tie_thumb_src('tie-large'); ?>"
       class="fancybox image"
       aria-controls="fancybox-wrap"
       aria-haspopup="dialog">
      <img src="<?php echo tie_thumb_src('tie-large'); ?>"
           title="<?php the_title(); ?>"
           alt="<?php the_title(); ?>">
    </a>
    <div class="wp-caption-text"><?php the_title(); ?></div>
  </figure>

</section>