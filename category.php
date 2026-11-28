<?php
/**
 *  Template Name:      Biblioteca Enigmas
 *  Theme URI:          https://github.com/gcamarenaprog/bibliotecaenigmas
 *  Description Theme:  Sahifa theme personalized for bibliotecaenigmas.com website!
 *  Author:             Guillermo Camarena
 *  Author URL:         http://gcamarenaprog.com
 *  File name:          category.php
 *  Description:        This file displays the category on the grid blog.
 *  Date:               12-10-2026 :)
 */
?>

<?php get_header(); ?>
<?php tie_breadcrumbs(); ?>

<?php
$term = get_queried_object();
$slug = $term->slug;

if ($slug === "blog-forteano" || $slug === "blog-del-autor" || $slug === "cuentos-del-autor") {
  $slug = true;
} else {
  $slug = false;
}
?>


<?php if ($slug): ?>  <!-- Home blog -->

  <section>
    <div id="main-content" class="container full-width">

      <!-- Welcome /-->
      <?php get_template_part('library/framework/blocks/blog/grid/welcome'); ?>

      <!-- Blockquote day /-->
      <?php get_template_part('library/framework/blocks/common/blockquote-day'); ?>

      <!-- Last news /-->
      <?php get_template_part('library/framework/blocks/blog/grid/last-posts'); ?>

    </div>
  </section>

<?php else: ?>  <!-- Categories blog -->

  <section>
    <div id="main-content" class="container full-width">

      <!-- Information /-->
      <?php get_template_part('library/framework/blocks/blog/grid/welcome'); ?>

      <!-- Blockquote day /-->
      <?php get_template_part('library/framework/blocks/common/blockquote-day'); ?>

      <!-- Table of posts only categories /-->
      <?php get_template_part('library/framework/blocks/blog/grid/list-posts'); ?>

      <!-- Last news /-->
      <?php get_template_part('library/framework/blocks/blog/grid/last-posts'); ?>

    </div>
  </section>


<?php endif; ?>

<?php get_footer(); ?>