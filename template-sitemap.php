<?php
/**
 * Template Name:      Biblioteca Enigmas - Sitemaps Page
 * Theme URI:          https://github.com/gcamarenaprog/bibliotecaenigmas
 * Description Theme:  Sahifa theme personalized for bibliotecaenigmas.com website!
 * Author:             Guillermo Camarena
 * Author URL:         http://gcamarenaprog.com
 * Path:               root
 * File name:          template-sitemap.php
 * Description:        This file show a sitemap book page.
 * Date:               20-10-2026 :)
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

            <!-- Image /-->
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

            <!-- Writers map -->
            <?php if ($postId == 18164) : ?>
              <?php get_template_part('library/framework/blocks/book/maps/book-writer-map'); ?>
            <?php endif ?>

            <!-- Editorials map -->
            <?php if ($postId === 18165) : ?>
              <?php get_template_part('library/framework/blocks/book/maps/book-editorial-map'); ?>
            <?php endif ?>

            <!-- Genres map -->
            <?php if ($postId == 18158) : ?>
              <?php get_template_part('library/framework/blocks/book/maps/book-genre-map'); ?>
            <?php endif ?>

            <!-- Multimedia genres map -->
            <?php if ($postId == 22604) : ?>
              <?php get_template_part('library/framework/blocks/book/maps/multimedia-map'); ?>
            <?php endif ?>

            <!-- Fortean blog map -->
            <?php if ($postId == 18159) : ?>
              <?php get_template_part('library/framework/blocks/blog/maps/fortean-blog-map'); ?>
            <?php endif ?>

            <!-- Writer blog map -->
            <?php if ($postId == 21455) : ?>
              <?php get_template_part('library/framework/blocks/blog/maps/writer-blog-map'); ?>
            <?php endif ?>

            <!-- Stories blog map -->
            <?php if ($postId == 26356) : ?>
              <?php get_template_part('library/framework/blocks/blog/maps/stories-blog-map'); ?>
            <?php endif ?>

            <div class="clear"></div>

            <hr>

          </div><!--./post-inner-->
        </article><!--/.post-listing-->

      </div><!--.tb-page-->

    </div><!--/.tb-main-folder-page-->
  </section>

<?php get_sidebar('genres'); ?>
<?php get_footer(); ?>