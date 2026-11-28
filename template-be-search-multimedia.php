<?php
/**
 * Template Name:      Biblioteca Enigmas - Search in multimedia
 * Theme URI:          https://github.com/gcamarenaprog/bibliotecaenigmas
 * Description Theme:  Sahifa theme personalized for bibliotecaenigmas.com website!
 * Author:             Guillermo Camarena
 * Author URL:         http://gcamarenaprog.com
 * Path:               root
 * File name:          template-be-search-multimedia.php
 * Description:        This file show searches multimedia book.
 * Date:               22-11-2026 :)
 */
?>

<?php get_header(); ?>
<?php tie_breadcrumbs(); ?>
<?php tie_setPostViews(); ?>
<?php $postId = get_the_ID(); ?>

  <section>
    <div class="tb-main-folder-page">

      <!-- Folder box -->
      <div class="tb-folder">
        <span></span>
      </div>

      <!-- Page box -->
      <div class="tb-page">

        <!-- Content -->
        <article <?php post_class('post-listing post'); ?> id="the-post" style="margin: 20px 10px;">

          <div class="post-inner">

            <!-- Meta -->
            <p class="post-meta">

              <!-- Date -->
              <?php tie_get_time() ?><br>

              <!-- Views -->
              <?php
              $text = __ti('Views');
              echo tie_views($text);
              ?>

            </p>

            <div class="clear"></div>

            <!-- Title -->
            <h1 class="tb-h1-page">
              <span class="tb-span-title">
                <?php the_title(); ?>
              </span>
            </h1>

            <hr>

            <!-- Image -->
            <?php if (!empty(tie_thumb_src())): ?>
              <div class="row_ mt20 mb20">
                <div class="col_-xxl-12 col_-xl-12 col_-md-12 col_-sm-12 col_xs-12 text-center">
                  <figure class="wp-caption-only">
                    <?php get_template_part('framework/parts/post-head'); ?>
                  </figure>
                </div>
              </div>
            <?php endif; ?>

            <hr>

            <!-- Content -->
            <?php the_content(); ?>

            <!-- Fast search -->
            <?php if ($postId == 22508) : ?>
              <?php get_template_part('library/framework/blocks/book/search/fast-search-multimedia'); ?>
            <?php else: ?>
              <!-- Search form -->
              <?php echo do_shortcode('[ivory-search id="22528" title="Búsqueda profunda multimedia"]'); ?>
            <?php endif ?>

            <div class="clear"></div>

            <hr class="pt10">

          </div><!--./post-inner-->

        </article><!--/.post-listing-->

      </div><!--.tb-page-->

    </div><!--/.tb-main-folder-page-->
  </section>

<?php get_footer(); ?>