<?php
/**
 * Template Name:      Biblioteca Enigmas - Search in writer blog
 * Theme URI:          https://github.com/gcamarenaprog/bibliotecaenigmas
 * Description Theme:  Sahifa theme personalized for bibliotecaenigmas.com website!
 * Author:             Guillermo Camarena
 * Author URL:         http://gcamarenaprog.com
 * Path:               root
 * File name:          template-be-search-writer-blog.php
 * Description:        This file show searches writer blog.
 * Date:               04-10-2026 :)
 */
?>

<?php get_header(); ?>
<?php tie_breadcrumbs(); ?>
<?php tie_setPostViews(); ?>
<?php $postId = get_the_ID(); ?>

  <section>
    <div class="tb-main" style="margin-top: -35px">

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
                <?php the_title(); ?>
              </span>
            </h1>

            <hr>

            <!-- Content /-->
            <?php the_content(); ?>

            <?php if ($postId == 20891) : ?>

              <!-- Fast search /-->
              <?php get_template_part('library/framework/blocks/blog/search/fast-search-writer-blog'); ?>

            <?php else: ?>

              <!-- Search form /-->
              <?php echo do_shortcode('[ivory-search id="21315" title="Busqueda en blog del autor"]'); ?>

            <?php endif ?>

          </div><!--/.post-inner-->

          <div class="clear"></div>

        </article><!--/.post-listing-->

      </div><!--./tb-page-->

    </div><!--./tb-main-->
  </section>

<?php get_footer(); ?>