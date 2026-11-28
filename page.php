<?php

/**
 * Template Name:      Biblioteca Enigmas
 * Theme URI:          https://github.com/gcamarenaprog/bibliotecaenigmas
 * Description Theme:  Sahifa theme personalized for bibliotecaenigmas.com website!
 * Author:             Guillermo Camarena
 * Author URL:         http://gcamarenaprog.com
 * Path:               /
 * File name:          page.php
 * Description:        This file shows page template.
 * Date:               01-10-2026 :)
 */
?>

<?php get_header(); ?>

<?php if (!have_posts()) : ?>
  <div class="content">
    <?php get_template_part('framework/parts/not-found'); ?>
  </div>
<?php endif; ?>

<?php

//Page Builder
$get_meta = get_post_custom($post->ID);
if (!empty($get_meta['tie_builder_active'][0])):

  if (!empty($get_meta['featured_posts'][0]))
    get_template_part('framework/parts/featured');

  if (!empty($get_meta['slider'][0]) && (!empty($get_meta['slider_pos'][0]) && $get_meta['slider_pos'][0] == 'big'))
    get_template_part('framework/parts/slider-home'); // Get Slider template
  ?>

  <div class="content">
    <?php
    if (!empty($get_meta['slider'][0]) && (!empty($get_meta['slider_pos'][0]) && $get_meta['slider_pos'][0] != 'big'))
      get_template_part('framework/parts/slider-home'); // Get Slider template

    get_template_part('framework/blocks');
    ?>
  </div><!-- .content /-->

<?php
// Normal Page
else: ?>

  <?php if (have_posts())
    while (have_posts()) : the_post(); ?>
      <?php
      if (function_exists('bp_current_component') && bp_current_component())
        $current_id = get_queried_object_id();
      else $current_id = $post->ID;
      $get_meta = get_post_custom($current_id);

      tie_update_reviews_info();

      if (!empty($get_meta["tie_post_head_cover"][0]))
        $content_width = 660;
      if (!empty($get_meta["tie_sidebar_pos"][0]) && $get_meta["tie_sidebar_pos"][0] == 'full')
        $content_width = 955;
      ?>

      <?php if (!empty($get_meta["tie_post_head_cover"][0])) : ?>
        <div class="post-cover-head">
          <?php get_template_part('framework/parts/post-head'); ?>
        </div>
      <?php endif; ?>

      <div class="content<?php if (!empty($get_meta["tie_post_head_cover"][0]))
        echo ' post-cover'; ?>">

      <?php if (
          empty($get_meta["tie_post_head_cover"][0]) ||
          (!empty($get_meta["tie_post_head_cover"][0]) && (!empty($get_meta['tie_post_head'][0]) && $get_meta['tie_post_head'][0] != 'thumb') && $get_meta['tie_post_head'][0] != 'lightbox')
      ) : ?>

        <?php tie_breadcrumbs() ?>
        <?php tie_setPostViews(); ?>

      <?php endif; ?>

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
            <article <?php post_class('post-listing post'); ?> id="the-post" style="margin: 20px 5px;">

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

                <div class="clear"></div>

                <div class="mt20">

                  <!-- Content /-->
                  <?php the_content(); ?>

                  <?php wp_link_pages(array('before' => '<div class="page-link">' . __ti('Pages:'), 'after' => '</div>')); ?>

                  <?php edit_post_link(__ti('Edit'), '<span class="edit-link">', '</span>'); ?>
                </div><!-- .entry /-->

                <?php if (tie_get_option('share_buttons_pages') && tie_get_option('share_post') && (!function_exists('is_buddypress') || (function_exists('is_buddypress') && !is_buddypress())))
                  get_template_part('framework/parts/share'); // Get Share Button template
                ?>
                <div class="clear"></div>
                <hr>
              </div><!-- .post-inner -->

              <?php
              # End of Post action ----------
              do_action('tie_end_of_post');
              ?>

            </article><!-- .post-listing -->

          </div><!--/.tb-page-->

        </div>
      </section>

    <?php endwhile; ?>

  </div><!-- .content -->

<?php endif; ?>

<?php get_sidebar(); ?>
<?php get_footer(); ?>