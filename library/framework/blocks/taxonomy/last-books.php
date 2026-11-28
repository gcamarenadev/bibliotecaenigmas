<?php
/**
 * Template Name:      Biblioteca Enigmas
 * Theme URI:          https://github.com/gcamarenaprog/bibliotecaenigmas
 * Description Theme:  Sahifa theme personalized for bibliotecaenigmas.com website!
 * Author:             Guillermo Camarena
 * Author URL:         http://gcamarenaprog.com
 * Path:               /library/framework/blocks/taxonomy/
 * File name:          last-books.php
 * Description:        This file shows the last books in books collections, encyclopedia collection or genre taxonomy file.
 * Date:               06-10-2026 :)
 */

$categoryId = null;
$categoryName = null;

// Get term
$term = get_term_by('slug', get_query_var('term'), get_query_var('taxonomy'));

// Get slug
$slug = $term->slug;

// Get the ID for a category slug
$category = get_term_by('slug', $slug, 'genre');
if ($category) {
  $categoryId = $category->term_id;
  set_query_var('categoryId', $categoryId);
}
?>

<!-- Select collection or genre -->
<?php if ($categoryId == 298 || $categoryId == 603 || $categoryId == 825): ?>

  <!-- Last books collections /-->
  <?php get_template_part('library/framework/blocks/taxonomy/last-books-collection'); ?>

<?php else: ?>

  <!-- Last books genre /-->
  <?php get_template_part('library/framework/blocks/taxonomy/last-books-genre'); ?>

<?php endif; ?>


