<?php global $paged;
/**
 * Template Name:     Biblioteca Enigmas - Home Books Grid Page
 * Theme URI:         https://github.com/gcamarenaprog/bibliotecaenigmas
 * Description Theme: Sahifa theme personalized for bibliotecaenigmas.com website!
 * Author:            Guillermo Camarena
 * Author URL:        http://gcamarenaprog.com
 * Path:              root
 * File name:         template-be-books-grid.php
 * Description:       This file show home book grid page.
 * Date:              05-10-2026 :)
 */
?>


<?php get_header(); ?>
<?php tie_breadcrumbs(); ?>
<?php tie_setPostViews(); ?>

<?php if (!have_posts()) : ?>
  <div class="content"><?php get_template_part('framework/parts/not-found'); ?></div>
<?php endif; ?>

  <section>
    <div class="content">

      <!-- Welcome /-->
      <?php get_template_part('library/framework/blocks/book/grid/welcome'); ?>

      <!-- Blockquote day /-->
      <?php get_template_part('library/framework/blocks/common/blockquote-day'); ?>

      <!-- Books grid /-->
      <?php get_template_part('library/framework/blocks/book/grid/last-books'); ?>

    </div><!--./content-->
  </section>

<?php get_footer(); ?>