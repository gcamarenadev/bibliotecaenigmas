<?php
/**
 *  Template Name:      Biblioteca Enigmas
 *  Theme URI:          https://github.com/gcamarenaprog/bibliotecaenigmas
 *  Description Theme:  Sahifa theme personalized for bibliotecaenigmas.com website!
 *  Author:             Guillermo Camarena
 *  Author URL:         http://gcamarenaprog.com
 *  File name:          last-posts.php
 *  Description:        This file displays the last posts on the grid blog.
 *  Date:               12-10-2026 :)
 */

$term = get_queried_object();
$slug = $term->slug;
$tieIcon = '';

if ($slug === "blog-forteano" || $slug === "blog-del-autor" || $slug === "cuentos-del-autor" || $slug === "mexico-forteano") {
  $class = "right";
} else {
  $class = "left";
}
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
          <h1 class="tb-h1-right"><span class="tb-span-title">PUBLICACIONES</span>
          </h1>
        </section>

        <hr>

        <!-- Cards -->
        <div class="row_">

          <?php
          if ($wp_query->have_posts()) : while ($wp_query->have_posts()) : $wp_query->the_post(); ?>

            <?php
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

            <?php $postTitle = get_the_title(); ?>

            <div class="col_-xxl-4 col_-xl-4 col_-md-4  col_-sm-6 col_xs-12 text-center mb10">
              <div class="tb-card-blog">

                <!-- Image /-->
                <div class="post-thumbnail <?php echo $tieIcon; ?> tb-card-blog-thumbnail tie-appear">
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

              </div><!--/.tbh-card-item-->
            </div><!--/.cols-->

          <?php endwhile; ?>

            <!-- No posts -->
          <?php else : ?>

            <!-- No more posts /-->
            <div class="tb-no-more-books">
              <p>No hay publicaciones.</p>
            </div>

          <?php endif ?>

          <?php wp_reset_query(); ?>


        </div><!--/.row_-->

        <hr>

      </div><!--/.tb-content-->

    </div><!--/.tb-main-block-->
  </section>

  <!-- Pagination /-->
<?php if ($wp_query->max_num_pages > 1)
  tie_pagenavi(); ?>

<?php wp_reset_query(); ?>