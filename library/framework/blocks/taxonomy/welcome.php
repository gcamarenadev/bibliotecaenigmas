<?php
/**
 * Template Name:      Biblioteca Enigmas
 * Theme URI:          https://github.com/gcamarenaprog/bibliotecaenigmas
 * Description Theme:  Sahifa theme personalized for bibliotecaenigmas.com website!
 * Author:             Guillermo Camarena
 * Author URL:         http://gcamarenaprog.com
 * Path:               /library/framework/blocks/taxonomy/
 * File name:          description.php
 * Description:        This file shows description and details of the genres in taxonomy file.
 * Date:               15-03-2026
 */

// Get genre image
$term = get_term_by('slug', get_query_var('term'), get_query_var('taxonomy'));
$filename = $term->slug . '_.jpg';
$imageUrl = get_template_directory_uri() . '/library/images/genres/' . $filename;

if ($term->slug == 'books') {
  $title = 'Biblioteca';
} else {
  $title = $term->slug;
}
?>

<div class="tb-main-folder-page">

  <!-- Folder box -->
  <div class="tb-folder">
    <span></span>
  </div>

  <!-- Page box -->
  <div class="tb-content">

    <!-- Title -->
    <h1 class="tb-h1-right">
      <span class="tb-span-title"><?php echo $term->name; ?></span>
    </h1>

    <hr>

    <!-- Image -->
    <?php if (!empty(tie_thumb_src())): ?>
      <div class=" col_-xxl-12 col_-xl-12 col_-md-12 col_-sm-12 col_xs-12 text-center pb10">
        <figure class="wp-caption-only">
          <img height="300"
               src="<?php echo $imageUrl; ?>"
               title="<?php echo $term->name; ?>"
               alt="<?php echo $term->name; ?>">
        </figure>
      </div>
    <?php endif; ?>

    <hr>

    <!-- Content -->
    <?php echo category_description(); ?>

    <hr>

    <!-- Advise -->
    <div class="col_-xxl-12 col_-xl-12 col_-md-12 col_-sm-12 col_xs-12">
      <p class="mt10 mb0 text-center" style="text-transform: uppercase;">
        <strong>LAS REFERENCIAS BIBLIOGRÁFICAS SON DE ÍNDOLE INVESTIGATIVO, HISTÓRICA, DOCUMENTATIVA E INFORMATIVA.</strong>
      </p>
    </div>

  </div><!--/.tb-content-->

</div><!--/.tb-main-folder-page-->