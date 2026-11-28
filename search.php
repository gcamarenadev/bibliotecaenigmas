<?php
/**
 * Template Name:      Biblioteca Enigmas - Search Blog
 * Theme URI:          https://github.com/gcamarenaprog/bibliotecaenigmas
 * Description Theme:  Sahifa theme personalized for bibliotecaenigmas.com website!
 * Author:             Guillermo Camarena
 * Author URL:         http://gcamarenaprog.com
 * Path:               /
 * File name:          search.php
 * Description:        This file calls the search results loop file.
 * Date:               30-09-2026 :)
 */

global $wp_query;
?>

<?php get_header(); ?>
<?php tie_breadcrumbs(); ?>

  <section>
    <div id="main-content" class="container full-width">

      <?php if (have_posts()) : ?>

        <!-- Get loop search results template /-->
        <section>

          <?php $loop_layout = tie_get_option('search_layout'); ?>

          <!-- Results found -->
          <?php get_template_part('loop'); ?>

          <!-- Pagination /-->
          <div class="mt30">
            <?php if ($wp_query->max_num_pages > 1)
              tie_pagenavi(); ?>
          </div>

        </section>

      <?php else : ?>

        <!-- Not search results /-->
        <section>
          <div id="post-0" class="post not-found post-listing">

            <!-- Title /-->
            <h1 class="tb-h1-search">
              <span class="tb-span-title">
                <?php _eti('Nothing Found'); ?>
              </span>
            </h1>

            <!-- Message /-->
            <div class="entry">

              <!-- Image /-->
              <div class="image-crash">
                <img src="https://bibliotecaenigmas.com/wp-content/themes/sahifa/library/images/images/404.png" alt=""
                     class="tie-appear">
              </div>

              <!-- Text /-->
              <p class="text-center"><?php _eti('Sorry, but nothing matched your search criteria. Please try again with some different keywords.'); ?></p>
            </div>

          </div><!--/.post-listing-->
        </section>

      <?php endif; ?>

    </div><!--/.main-content-->
  </section>

<?php get_footer(); ?>