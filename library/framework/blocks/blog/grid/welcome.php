<?php
/**
 *  Template Name:      Biblioteca Enigmas
 *  Theme URI:          https://github.com/gcamarenaprog/bibliotecaenigmas
 *  Description Theme:  Sahifa theme personalized for bibliotecaenigmas.com website!
 *  Author:             Guillermo Camarena
 *  Author URL:         http://gcamarenaprog.com
 *  File name:          information.php
 *  Description:        This file displays the name and description of the category on the grid blog.
 *  Date:               12-10-2026 :)
 */

$category = get_queried_object();
$slug = $category->slug;
$filename = $slug . '.jpg';
$imageUrl = get_template_directory_uri() . '/library/images/categories/' . $filename;
$categoryId = get_query_var('cat');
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
          <?php echo single_cat_title('', false) ?></span>
        </h1>
      </section>

      <hr>

      <!-- Image -->
      <div class="row_">
        <div class=" col_-xxl-12 col_-xl-12 col_-md-12 col_-sm-12 col_xs-12 text-center">
          <figure class="wp-caption-only">
            <img class="tie-appear"
                 height="300"
                 src="<?php echo $imageUrl; ?>"
                 title="<?php echo single_cat_title('', false) ?>"
                 alt="<?php echo single_cat_title('', false) ?>">
          </figure>
        </div>
      </div>

      <!--      --><?php //elseif ($categoryId === 1300): ?>
      <!---->
      <!--        <div class="row_">-->
      <!--          <div class=" col_-xxl-12 col_-xl-12 col_-md-12 col_-sm-12 col_xs-12 text-center">-->
      <!--            <figure class="wp-caption-only">-->
      <!--              <img width="953"-->
      <!--                   height="300"-->
      <!--                   title="--><?php //echo single_cat_title('', false) ?><!--"-->
      <!--                   src="https://bibliotecaenigmas.com/wp-content/themes/sahifa/library/images/sections/fortean-blog.jpg"-->
      <!--                   class="tie-appear">-->
      <!--            </figure>-->
      <!--          </div>-->
      <!--        </div>-->
      <!---->
      <!--      --><?php //elseif ($categoryId === 1491): ?>
      <!---->
      <!--        <div class="row_">-->
      <!--          <div class=" col_-xxl-12 col_-xl-12 col_-md-12 col_-sm-12 col_xs-12 text-center">-->
      <!--            <figure class="wp-caption-only">-->
      <!--              <img width="953"-->
      <!--                   height="300"-->
      <!--                   title="--><?php //echo single_cat_title('', false) ?><!--"-->
      <!--                   src="https://bibliotecaenigmas.com/wp-content/themes/sahifa/library/images/sections/author-blog.jpg"-->
      <!--                   class="tie-appear">-->
      <!--            </figure>-->
      <!--          </div>-->
      <!--        </div>-->
      <!---->
      <!--      --><?php //elseif ($categoryId === 1881): ?>
      <!---->
      <!---->
      <!--        <div class="row_">-->
      <!--          <div class=" col_-xxl-12 col_-xl-12 col_-md-12 col_-sm-12 col_xs-12 text-center">-->
      <!--            <figure class="wp-caption-only">-->
      <!--              <img width="953"-->
      <!--                   height="300"-->
      <!--                   title="--><?php //echo single_cat_title('', false) ?><!--"-->
      <!--                   src="https://bibliotecaenigmas.com/wp-content/themes/sahifa/library/images/sections/stories.jpg"-->
      <!--                   class="tie-appear">-->
      <!--            </figure>-->
      <!--          </div>-->
      <!--        </div>-->
      <!---->
      <!--      --><?php //else: ?>
      <!--        <div class="row_">-->
      <!--          <div class=" col_-xxl-12 col_-xl-12 col_-md-12 col_-sm-12 col_xs-12 text-center">-->
      <!--            <figure class="wp-caption-only">-->
      <!--              <img width="953"-->
      <!--                   height="300"-->
      <!--                   title="--><?php //echo single_cat_title('', false) ?><!--"-->
      <!--                   src="--><?php //echo $logo; ?><!--"-->
      <!--                   class="tie-appear">-->
      <!--            </figure>-->
      <!--          </div>-->
      <!--        </div>-->
      <!--      --><?php //endif; ?>

      <!-- Description -->
      <section>
        <div class="entry mt10">
          <?php echo category_description(); ?>
        </div>
      </section>

      <hr>

      <?php if ($categoryId !== 1491): ?>
        <!-- Advise -->
        <section>
          <p class="mt10 mb0 text-center">
            <strong>LAS REFERENCIAS BIBLIOGRÁFICAS SON DE ÍNDOLE INVESTIGATIVO, HISTÓRICA, DOCUMENTATIVA E INFORMATIVA,
              SON EXTRAÍDOS DE REVISTAS, LIBROS, ENCICLOPEDIAS, ETC., VER SECCIÓN DE REFERENCIAS.</strong>
          </p>
        </section>
      <?php else: ?>

        <!-- Advise -->
        <section>
          <p class="mt10 mb0 text-center">
            <strong>Todas las publicaciones son opiniones basadas en pensamientos y experiencias personales del
              autor.</strong>
          </p>
        </section>
      <?php endif; ?>

    </div><!--.tb-box /-->
</section>