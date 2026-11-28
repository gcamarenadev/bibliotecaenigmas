<?php
/**
 * Template Name:      Biblioteca Enigmas
 * Theme URI:          https://github.com/gcamarenaprog/bibliotecaenigmas
 * Description Theme:  Sahifa theme personalized for bibliotecaenigmas.com website!
 * Author:             Guillermo Camarena
 * Author URL:         http://gcamarenaprog.com
 * Path:               /library/framework/blocks/blog/single/
 * File name:          related.php
 * Description:        This file contains the related section of a blog post page.
 * Date:               19-10-2026 :)
 */

global $get_meta, $post, $do_not_duplicate;

if ((tie_get_option('related') && empty($get_meta["tie_hide_related"][0])) || (isset($get_meta["tie_hide_related"][0]) && $get_meta["tie_hide_related"][0] == 'no')):
  $related_no = tie_get_option('related_number') ? tie_get_option('related_number') : 3;

  if (!empty($get_meta["tie_sidebar_pos"][0]) && $get_meta["tie_sidebar_pos"][0] == 'full' && tie_get_option('related_number_full'))
    $related_no = tie_get_option('related_number_full');

  $query_type = tie_get_option('related_query');
  if ($query_type == 'author') {
    $args = array('post__not_in' => array($post->ID), 'posts_per_page' => $related_no, 'author' => get_the_author_meta('ID'), 'no_found_rows' => 1);
  } elseif ($query_type == 'tag') {
    $tags = wp_get_post_tags($post->ID);
    $tags_ids = array();
    foreach ($tags as $individual_tag)
      $tags_ids[] = $individual_tag->term_id;
    $args = array('post__not_in' => array($post->ID), 'posts_per_page' => $related_no, 'tag__in' => $tags_ids, 'no_found_rows' => 1);
  } else {
    $categories = get_the_category($post->ID);
    $category_ids = array();
    foreach ($categories as $individual_category)
      $category_ids[] = $individual_category->term_id;
    $args = array('post__not_in' => array($post->ID), 'posts_per_page' => $related_no, 'category__in' => $category_ids, 'no_found_rows' => 1);
  }
  $related_query = new wp_query($args);
  if ($related_query->have_posts()) : $count = 0;

    $category = get_the_category();
    $categoryId = $category[0]->cat_ID;
    $parentCategories = get_category_parents($categoryId);

    if (str_contains($parentCategories, 'Blog forteano')) {
      $tieIcon = 'tie_fortean';
    } else if (str_contains($parentCategories, 'Blog del autor')) {
      $tieIcon = 'tie_author';
    } else if (str_contains($parentCategories, 'Cuentos del autor')) {
      $tieIcon = 'tie_story';
    } else if (str_contains($parentCategories, 'México forteano')) {
      $tieIcon = 'tie_flag';
    }
    ?>

    <section>
      <div class="tb-main-block">

        <!-- Folder box -->
        <div class="tb-folder">
          <span></span>
        </div>

        <!-- Content box -->
        <div class="tb-content">

          <!-- Title -->
          <h1 class="tb-h1-left">
            <span class="tb-span-title">RELACIONADOS</span>
          </h1>

          <hr>

          <!-- Cards -->
          <div class="row_ g-2">

            <?php while ($related_query->have_posts()) : $related_query->the_post();
              $do_not_duplicate[] = get_the_ID(); ?>

              <div class="col_-xxl-4 col_-xl-4 col_-md-4  col_-sm-4 text-center">
                <div class="tb-card-blog">

                  <!-- Image /-->
                  <div class=" post-thumbnail <?php echo $tieIcon; ?> tb-card-blog-thumbnail tie-appear">
                    <a href="<?php the_permalink(); ?>" rel="bookmark" title="Ir a la publicación">
                      <?php the_post_thumbnail(); ?>
                      <li class="fa overlay-icon tb-card-blog-overlay-icon"></li>
                    </a>
                  </div>

                  <!-- Title -->
                  <div class="tb-card-related-title pt15 mb0" title="Ir a la publicación">
                    <a href="<?php the_permalink(); ?>" rel="bookmark"><?php the_title() ?></a>
                  </div>

                </div><!--/.tb-card-blog-->
              </div><!--/.col-->

            <?php endwhile; ?>
            <div class="clear"></div>

          </div><!--/.row-->

          <hr>

        </div><!--/.tb-content-->
      </div><!--/.tb-main-block-->
    </section>

    <div class="clear"></div>

  <?php
  endif;
  wp_reset_query();
endif; ?>