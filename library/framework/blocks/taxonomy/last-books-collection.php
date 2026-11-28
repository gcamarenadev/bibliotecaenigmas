<?php
/**
 * Template Name:      Biblioteca Enigmas
 * Theme URI:          https://github.com/gcamarenaprog/bibliotecaenigmas
 * Description Theme:  Sahifa theme personalized for bibliotecaenigmas.com website!
 * Author:             Guillermo Camarena
 * Author URL:         http://gcamarenaprog.com
 * Path:               /library/framework/blocks/taxonomy/
 * File name:          last-books-collection.php
 * Description:        This file shows the last books collections in taxonomy file.
 * Date:               20-10-2026 :)
 */

$parentCategoryId = get_query_var('categoryId');

// Get genre image
$term = get_term_by('slug', get_query_var('term'), get_query_var('taxonomy'));

// 1. Get current page
$paged = get_query_var('paged') ? get_query_var('paged') : 1;

// 2. How much terms per page?
$terms_per_page = 9;
$offset = ($paged - 1) * $terms_per_page;

// 3. Count the total number of terms in the taxonomy to calculate the total number of pages
$total_terms = count(get_terms(array(
    'taxonomy' => 'genre',
    'hide_empty' => false,
    'child_of' => $parentCategoryId,
)));

// 4. Perform the query with limits and offset
$terms = get_terms(array(
    'taxonomy' => 'genre',
    'hide_empty' => false,
    'number' => $terms_per_page,
    'offset' => $offset,
    'child_of' => $parentCategoryId,
));
?>

<!-- Content -->
<section>
  <div class="tb-main-block">

    <!-- Folder box -->
    <div class="tb-folder">
      <span></span>
    </div>

    <div class="tb-content">

      <!-- Title /-->
      <h1 class="tb-h1-left">
        <span class="tb-span-title">COLECCIÓN DE <?php echo $term->name; ?></span>
      </h1>

      <hr>

      <!-- Cards /-->
      <div class="row_ g-2">

        <?php if ($terms): ?>

          <?php foreach ($terms as $subcat): ?>
            <?php
            $termId = $subcat->term_id;
            $url = get_term_link($termId);
            $image = get_template_directory_uri() . '/library/images/genres/' . $subcat->slug . '.jpg';
            $name = $subcat->name;
            ?>

            <!-- Card -->
            <div class="col_-xxl-4 col_-xl-4 col_-md-4 col_-sm-12 col_xs-12 text-center">
              <div class="tb-card-blog">

                <!-- Image /-->
                <div class="post-thumbnail tie_fortean tb-card-blog-thumbnail tie-appear">
                  <a href="<?php echo $url; ?>" rel="bookmark"
                     title="<?php echo $name; ?>">
                    <img width="660" height="380"
                         src="<?php echo $image; ?>"
                         class="attachment-post-thumbnail size-post-thumbnail wp-post-image tie-appear"
                         alt="<?php echo $name; ?>"
                    >
                    <li class="fa overlay-icon tb-card-blog-overlay-icon"></li>
                  </a>
                </div>

                <!-- Title -->
                <div class="tb-card-blog-title pt15 mb0" title="Ir a la subcategoría">
                  <a href="<?php echo $url; ?>" rel="bookmark"><?php echo $name; ?></a>
                </div>

              </div><!--./tb-card-blog-->
            </div><!--./col-->

          <?php endforeach; ?>

          <!-- No books -->
        <?php else : ?>

          <div class="col_-12">
            <div class="row_">
              <p class="text-center">No hay publicaciones.</p>
            </div>
          </div>

        <?php endif ?>

      </div><!--/.row-->

      <hr>

    </div><!--/.tb-content-->

  </div><!--./tb-main-block-->
</section>

<!-- Pagination -->
<div class="pagination pb10">
  <span class="pages">Página <?php echo $paged; ?> de <?php echo ceil($total_terms / $terms_per_page) ?></span>

  <?php
  $big = 999999999;

  echo paginate_links(array(
      'base' => str_replace($big, '%#%', esc_url(get_pagenum_link($big))),
      'format' => '?paged=%#%',
      'prev_text' => '«',
      'next_text' => '»',
      'current' => $paged,
      'total' => ceil($total_terms / $terms_per_page),
  )); ?>
</div>