<?php
/**
 * Template Name:      Biblioteca Enigmas
 * Theme URI:          https://github.com/gcamarenaprog/bibliotecaenigmas
 * Description Theme:  Sahifa theme personalized for bibliotecaenigmas.com website!
 * Author:             Guillermo Camarena
 * Author URL:         http://gcamarenaprog.com
 * Path:               /
 * File name:          single.php
 * Description:        This file show a single post of blog.
 * Date:               17-10-2026 :)
 */
?>

<?php get_header(); ?>
<?php tie_breadcrumbs(); ?>
<?php tie_setPostViews(); ?>

<?php if (!have_posts()) : ?>
  <div class="content">
    <?php get_template_part('framework/parts/not-found'); ?>
  </div>
<?php endif; ?>

<?php while (have_posts()) :
  the_post(); ?>

  <div class="content">

  <!-- Content and share /-->
  <article>
    <div <?php post_class('post-listing'); ?> id="the-post" style="margin-bottom: 35px !important;">

      <div class="post-inner">

        <!-- Meta -->
        <?php get_template_part('library/framework/blocks/blog/single/meta'); ?>

        <!-- Image -->
        <?php get_template_part('library/framework/blocks/blog/single/thumbnail'); ?>

        <hr>

        <!-- Entry -->
        <div class="entry">

          <!-- Content -->
          <?php the_content(); ?>

          <!-- Pagination -->
          <?php wp_link_pages(array('before' => '<div class="page-link">' . __ti('Pages:'), 'after' => '</div>')); ?>

          <hr>

          <!-- Edit link-->
          <?php edit_post_link(__ti('Edit'), '<span class="edit-link">', '</span>'); ?>

        </div><!--./entry-->

        <!-- Share -->
        <?php get_template_part('library/framework/blocks/blog/single/share'); ?>

        <div class="clear"></div>

      </div><!--./post-inner-->
    </div><!--./post-listing-->

    <?php
    # End of Post action ----------
    do_action('tie_end_of_post');
    ?>

  </article>

  <!--/Author-->
  <?php get_template_part('library/framework/blocks/common/author'); ?>

  <!--/Navigation-->
  <?php if (tie_get_option('post_nav')): ?>
  <?php get_template_part('library/framework/blocks/blog/single/navigation'); ?>

<?php endif; ?>

  <!--/Related-->
  <?php if (tie_get_option('related_position') != 'in')
  get_template_part('library/framework/blocks/blog/single/related'); ?>

  <!--/Check also-->
  <?php get_template_part('library/framework/blocks/blog/single/check-also'); ?>

<?php endwhile; ?>

  <div class="clear"></div>
  </div><!--/.content-->

  <!-- Sidebar -->
<?php get_sidebar(); ?>

  <!-- Footer -->
<?php get_footer(); ?>