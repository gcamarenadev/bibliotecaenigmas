<?php
/**
 * Template Name:      Biblioteca Enigmas
 * Theme URI:          https://github.com/gcamarenaprog/bibliotecaenigmas
 * Description Theme:  Sahifa theme personalized for bibliotecaenigmas.com website!
 * Author:             Guillermo Camarena
 * Author URL:         http://gcamarenaprog.com
 * Path:               /library/framework/blocks/book/grid/
 * File name:          last-books.php
 * Description:        This file displays last books section on the grid books.
 * Date:               22-11-2026 :)
 */

global $block, $get_meta, $paged;
wp_enqueue_script('tie-cycle');

$arguments = array(
    'post_type' => 'book',
    'posts_per_page' => 24,
    'paged' => $paged,
    'tax_query' => array(
        array(
            'taxonomy' => 'genre',
            'field' => 'term_id',
            'terms' => array(1523),
            'operator' => 'NOT IN',
        ),
    ),
);

$wp_query = new WP_Query($arguments);
?>

  <!-- Content /-->
  <div class="tb-main-block">

    <!-- Folder box -->
    <div class="tb-folder">
      <span></span>
    </div>

    <div class="tb-content">

      <!-- Title /-->
      <h1 class="tb-h1-right">
        <span class="tb-span-title">
          LIBROS</span>
      </h1>

      <hr>

      <!-- Cards /-->
      <div class="row_ g-2">

        <?php if ($wp_query->have_posts()) : while ($wp_query->have_posts()) : $wp_query->the_post();

          // Get data of the books
          $titleAndSubtitle = get_the_title();
          $title = getTitle($titleAndSubtitle);
          $writer = get_the_term_list($post->ID, 'writer', '', ', ', '');
          $text = __ti('Views');
          $views = tie_views($text);

          // Get genre
          $genres = get_the_term_list($post->ID, 'genre', '', ', ', '');
          if (empty($genres)) {
            $genres = 'No asignado';
          }
          ?>

          <!-- Card -->
          <div class="col_-xxl-4 col_-xl-4 col_-md-4 col_-sm-12 col_xs-12 text-center">
            <div class="tb-card-book">

              <?php if (function_exists("has_post_thumbnail") && has_post_thumbnail()) : ?>

                <!-- Cover -->
                <section>
                  <?php
                  $be_theme_check = get_post_meta($post->ID, 'be_theme_check', true);
                  if ($be_theme_check != 'yes') {
                    echo '<div  class="post-thumbnail tie_check tie-appear tb-card-book-thumbnail">';
                  } else {
                    echo '<div  class="post-thumbnail tie_book tie-appear tb-card-book-thumbnail">';
                  }
                  ?>
                  <a href="<?php the_permalink(); ?>" rel="bookmark">
                    <?php the_post_thumbnail(); ?>
                    <li
                        class="fa overlay-icon tb-card-book-overlay-icon">
                    </li>
                  </a>
                </section>

              <?php endif; ?>

              <!-- Data -->
              <div class="tb-card-book-data">

                <!-- Title -->
                <div class="tb-card-book-title mt10 mb30">
                  <a href="<?php the_permalink(); ?>" rel="bookmark">
                    <?php echo $title; ?>
                  </a>
                </div>

                <!-- Writer -->
                <div class="tb-card-book-writer mb10">
                  <?php echo $writer; ?>
                </div>

                <!-- Genres -->
                <div class="tb-card-book-genres mb5">
                  <?php echo $genres; ?>
                </div>

                <!-- Date /-->
                <div class="tb-card-book-date-views mb5">
                  <?php $date = tie_get_time(); ?>
                </div>

                <!-- Views /-->
                <div class="tb-card-book-date-date mb5">
                  <?php echo tie_views(); ?>
                  <span><?php echo 'visitas'; ?></span>
                </div>

              </div><!--/tb-card-book-data-->

            </div><!--/.tb-card-book-->
          </div><!--/.cols-->

        <?php endwhile; ?>

          <!-- No books -->
        <?php else : ?>

          <!-- No posts /-->
          <section>
            <div class="col_-12">
              <div class="row_">
                <p class="text-center">No hay publicaciones.</p>
              </div>
            </div>
          </section>

        <?php endif ?>

        <div class="col_-12"></div>

      </div><!--./row_-->

      <hr>

    </div><!--/.tb-content-->
  </div><!--/.tb-main-->

  <!-- Pagination /-->
<?php if ($wp_query->max_num_pages > 1)
  tie_pagenavi(); ?>