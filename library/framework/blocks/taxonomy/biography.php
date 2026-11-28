<?php
/**
 * Template Name:      Biblioteca Enigmas
 * Theme URI:          https://github.com/gcamarenaprog/bibliotecaenigmas
 * Description Theme:  Sahifa theme personalized for bibliotecaenigmas.com website!
 * Author:             Guillermo Camarena
 * Author URL:         http://gcamarenaprog.com
 * Path:               /library/framework/blocks/taxonomy/
 * File name:          biography.php
 * Description:        This file shows description and details of the writers.
 * Date:               06-10-2026 :)
 */

// Get genre image
$term = get_term_by('slug', get_query_var('term'), get_query_var('taxonomy'));
$filename = $term->slug . '.jpg';
$imageUrl = get_template_directory_uri() . '/library/images/writers/' . $filename;

// Use get_headers() function
$headers = @get_headers($imageUrl);

// Use condition to check the existence of URL
if ($headers && strpos($headers[0], '200')) {
} else {
  $imageUrl = get_template_directory_uri() . '/library/images/writers/no-image.jpg';
}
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
        <div class="col_-xxl-12 col_-xl-12 col_-md-12 col_-sm-12 col_xs-12">
          <h1 class="tb-h1-folder-right">
            <span class="tb-span-title"><?php echo $term->name; ?></span>
          </h1>
          <hr>
        </div>

        <!-- Image /-->
        <?php if (!empty(tie_thumb_src())): ?>
          <figure class="wp-caption-writer aligncenter">
            <img src="<?php echo $imageUrl; ?>"
                 title="<?php echo $term->name; ?>"
                 alt="<?php echo $term->name; ?>"
                 class="attachment-big-slider size-big-slider wp-post-image tie-appear">
            <figcaption class="wp-caption-writer-text">
              <p><?php echo single_cat_title('', false) ?></p>
            </figcaption>
          </figure>
        <?php endif; ?>

      </div><!--./row_-->

      <div class="clear"></div>
      <hr>
      <!-- Content /-->
      <?php echo category_description(); ?>

      <hr>
      <!-- Advise -->
      <div class="col_-xxl-12 col_-xl-12 col_-md-12 col_-sm-12 col_xs-12 text-center">
        <p class="mt10 mb0"><strong>Nota: Las referencias bibliográficas son de índole investigativo, histórico,
            documentativo e informativo, de ser otro tipo se señalará explícitamente.</strong>
        </p>
      </div>

    </div><!--/.tb-page-->

  </div><!--/.tb-main-folder-page-->
</section>

<div class="clear"></div>