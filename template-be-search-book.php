<?php
/**
 * Template Name:      Biblioteca Enigmas - Search in books
 * Theme URI:          https://github.com/gcamarenaprog/bibliotecaenigmas
 * Description Theme:  Sahifa theme personalized for bibliotecaenigmas.com website!
 * Author:             Guillermo Camarena
 * Author URL:         http://gcamarenaprog.com
 * Path:               root
 * File name:          template-be-search-book.php
 * Description:        This file show the searches books.
 * Date:               22-11-2026 :)
 */
?>

<?php get_header(); ?>
<?php tie_breadcrumbs(); ?>
<?php tie_setPostViews(); ?>
<?php $postId = get_the_ID(); ?>


  <!-- Content -->
  <section>
    <div class="tb-main-folder-page">

      <!-- Folder box -->
      <div class="tb-folder">
        <span></span>
      </div>

      <!-- Page box -->
      <div class="tb-page">

        <!-- .post-listing -->
        <article <?php post_class('post-listing post'); ?> id="the-post" style="margin: 20px 10px;">

          <div class="post-inner">

            <!-- Meta /-->
            <p class="post-meta">

              <!-- Date /-->
              <?php tie_get_time() ?><br>

              <!-- Views /-->
              <?php
              $text = __ti('Views');
              echo tie_views($text);
              ?>
            </p>

            <div class="clear"></div>

            <!-- Title /-->
            <h1 class="tb-h1-page">
                  <span class="tb-span-title">
                    <?php the_title(); ?></span>
            </h1>

            <hr>

            <!-- Featured image /-->
            <?php if (!empty(tie_thumb_src())): ?>
              <div class="row_ mt20 mb20">
                <div class="col_-xxl-12 col_-xl-12 col_-md-12 col_-sm-12 col_xs-12 text-center">
                  <figure class="wp-caption-only">
                    <?php get_template_part('framework/parts/post-head'); ?>
                  </figure>
                </div>
              </div>
            <?php endif; ?>

            <!-- Content /-->
            <?php the_content(); ?>

            <hr>

            <!-- Books search table -->
            <?php if ($postId == 17841) : ?>
              <?php $query = get_query_var('query'); ?>
              <?php get_template_part('library/framework/blocks/book/search/fast-search'); ?>
            <?php endif ?>

            <!-- Deep search books -->
            <?php if ($postId == 20904) : ?>
              <?php echo do_shortcode('[ivory-search id="20863" title="Búsqueda de libros"]'); ?>
            <?php endif ?>

            <!-- Writer search table -->
            <?php if ($postId == 15359) : ?>
              <?php set_query_var('taxonomyName', 'writer'); ?>
              <?php get_template_part('library/framework/blocks/book/search/taxonomy-search'); ?>
            <?php endif ?>

            <!-- Editorial search table -->
            <?php if ($postId == 15363) : ?>
              <?php set_query_var('taxonomyName', 'editorial'); ?>
              <?php get_template_part('library/framework/blocks/book/search/taxonomy-search'); ?>
            <?php endif ?>

            <!-- Genre search table -->
            <?php if ($postId == 15364) : ?>
              <?php set_query_var('taxonomyName', 'genre'); ?>
              <?php get_template_part('library/framework/blocks/book/search/taxonomy-search'); ?>
            <?php endif ?>

            <hr class="pt10">

          </div><!--./post-inner-->
        </article>

      </div><!--.tb-page-->

    </div><!--/.tb-content-->
  </section>

<?php get_footer(); ?>