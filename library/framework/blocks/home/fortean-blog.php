<?php
/**
 * Template Name:      Biblioteca Enigmas
 * Theme URI:          https://github.com/gcamarenaprog/bibliotecaenigmas
 * Description Theme:  Sahifa theme personalized for bibliotecaenigmas.com website!
 * Author:             Guillermo Camarena
 * Author URL:         http://gcamarenaprog.com
 * Path:               /library/framework/blocks/home/
 * File name:          last-post-fortean-blog.php
 * Description:        This file shows the last post fortean blog section in home page.
 * Date:               12-10-2026 :)
 */
?>

<section>
  <div class="tb-main-block">

    <!-- Folder box -->
    <div class="tb-folder">
      <span></span>
    </div>

    <div class="tb-content">

      <!-- Title /-->
      <section>
        <h1 class="tb-h1-right">
      <span class="tb-span-title">
        BLOG FORTEANO</span>
        </h1>
      </section>

      <hr>

      <!-- Cards /-->
      <section>
        <div class="row_ g-2">

          <?php
          global $block, $get_meta;
          wp_enqueue_script('tie-cycle');

          $cat_id = 1300;

          $arguments_blog = array(
              'post_type' => array('post'),
              'posts_per_page' => 3,
              'paged' => $paged,
              'cat' => $cat_id,
              'category__not_in' => array(1471),
          );

          $wp_query = new WP_Query($arguments_blog);
          ?>

          <?php
          $count = 0;
          if ($wp_query->have_posts()) : while ($wp_query->have_posts()) :
            $wp_query->the_post();

            $postTitle = get_the_title();
            $count++;

            if ($count == 1) {
              $class = 'col_-sm-12';
            } else {
              $class = 'col_-sm-6';
            }
            ?>

            <div class="col_-xxl-4 col_-xl-4 col_-md-4  <?php echo $class; ?> col_xs-12 text-center">
              <div class="tb-card-blog">

                <!-- Image /-->
                <div class=" post-thumbnail tie_fortean tb-card-blog-thumbnail tie-appear">
                  <a href="<?php the_permalink(); ?>" rel="bookmark" title="Ir a la publicación">
                    <?php the_post_thumbnail(); ?>
                    <li class="fa overlay-icon tb-card-blog-overlay-icon"></li>
                  </a>
                </div>

                <!-- Title -->
                <div class="tb-card-blog-title pt15 mb0" title="Ir a la publicación">
                  <a href="<?php the_permalink(); ?>" rel="bookmark"><?php echo $postTitle; ?></a>
                </div>

                <!-- Date /-->
                <div class="tb-card-blog-date-views pt5">
                  <?php $date = tie_get_time(); ?>
                </div>

                <!-- Views /-->
                <div class="tb-card-blog-date-views pt5">
                  <?php echo tie_views(); ?><?php echo 'visitas'; ?>
                </div>

              </div><!--/.tb-card-blog-->
            </div><!--/.cols-->

          <?php endwhile; ?>

          <?php else : ?>

            <!-- No more posts /-->
            <section>
              <div class="col_-12">
                <div class="row_">
                  <p class="text-center">No hay publicaciones.</p>
                </div>
              </div>
            </section>

          <?php endif ?>

          <?php wp_reset_query(); ?>

          <div class="col_-12">
          </div><!--/.col_-12-->

        </div><!--/.row_-->
      </section>

      <hr>

      <!-- Button-->
      <section>
        <div class="text-right">
          <a title="Ir al blog forteano"
             href="https://bibliotecaenigmas.com/category/blog-forteano/"
             class="tb-button">INGRESAR</a>
        </div>
      </section>

    </div><!--/.tb-content-->

  </div><!--/.tb-main-block-->
</section>