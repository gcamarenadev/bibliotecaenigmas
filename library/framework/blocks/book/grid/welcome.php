<?php
/**
 * Template Name:      Biblioteca Enigmas
 * Theme URI:          https://github.com/gcamarenaprog/bibliotecaenigmas
 * Description Theme:  Sahifa theme personalized for bibliotecaenigmas.com website!
 * Author:             Guillermo Camarena
 * Author URL:         http://gcamarenaprog.com
 * Path:               /library/framework/blocks/book/grid/
 * File name:          welcome.php
 * Description:        This file displays welcome section on the grid books.
 * Date:               05-10-2026 :)
 */
?>

<section>
  <div class="tb-main-folder-page">

    <!-- Folder box -->
    <div class="tb-folder">
      <span></span>
    </div>

    <!-- Page box -->
    <div class="tb-page">

      <div class="row_ align_-items-end">

        <!-- Title -->
        <div class="col_-xxl-10 col_-xl-10 col_-md-10 col_-sm-6 col_xs-12">
          <h1 class="tb-h1-folder-right">
            <span class="tb-span-title"><?php the_title(); ?></span>
          </h1>
        </div><!--./col_-->

        <!-- Meta -->
        <div class="col_-xxl-2 col_-xl-2 col_-md-2 col_-sm-6 col_xs-12 text-center">
          <p class="post-meta">

            <!-- Date /-->
            <?php tie_get_time() ?><br>

            <!-- Views /-->
            <?php $text = __ti('Views');
            echo tie_views($text);
            ?>

          </p>
        </div><!--./col_-->

      </div><!--./row-->

      <!-- Featured image /-->
      <?php if (!empty(tie_thumb_src())): ?>
        <div class="row_">
          <div class=" col_-xxl-12 col_-xl-12 col_-md-12 col_-sm-12 col_xs-12 text-center pb10">
            <hr>
            <figure class="wp-caption-only">
              <?php get_template_part('framework/parts/post-head'); ?>
            </figure>
          </div>
        </div>
      <?php endif; ?>

      <div class="clear"></div>

      <!-- Content /-->
      <?php the_content(); ?>

    </div><!--/.tb-page-->

  </div><!--/.tb-main-folder-page-->
</section>