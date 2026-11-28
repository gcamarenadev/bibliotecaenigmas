<?php
/**
 * Template Name:      Biblioteca Enigmas - Search in fortean blog
 * Theme URI:          https://github.com/gcamarenaprog/bibliotecaenigmas
 * Description Theme:  Sahifa theme personalized for bibliotecaenigmas.com website!
 * Author:             Guillermo Camarena
 * Author URL:         http://gcamarenaprog.com
 * Path:               root
 * File name:          template-be-search-fortean-blog.php
 * Description:        This file show searches fortean blog.
 * Date:               05-10-2026 :)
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

            <?php if ($postId == 18134) : ?>
              <!-- Fast search /-->
              <?php get_template_part('library/framework/blocks/blog/search/fast-search-fortean-blog'); ?>

            <?php else: ?>

              <!-- Search form /-->
              <?php echo do_shortcode('[ivory-search id="20893" title="Busqueda en blog forteano"]'); ?>

            <?php endif ?>

            <div class="clear"></div>
            <hr>
          </div><!--./post-inner-->
        </article>

      </div><!--.tb-page-->

    </div><!--/.tb-content-->
  </section>

<?php get_footer(); ?>