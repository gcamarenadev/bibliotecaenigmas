<?php
/**
 * Template Name:     Biblioteca Enigmas - Editorial Taxonomy
 * Theme URI:         https://github.com/gcamarenaprog/bibliotecaenigmas
 * Description Theme: Sahifa theme personalized for bibliotecaenigmas.com website!
 * Author:            Guillermo Camarena
 * Author URL:        http://gcamarenaprog.com
 * Path:              /library/
 * File name:         taxonomy-editorial.php
 * Description:       This file show the editorial taxonomy.
 * Date:              05-10-2026 :)
 */
?>

<?php get_header(); ?>
<?php tie_breadcrumbs(); ?>

  <!-- PHP code /-->
<?php get_template_part('library/framework/blocks/taxonomy/query'); ?>

  <!-- Blockquote day /-->
<?php get_template_part('library/framework/blocks/taxonomy/blockquote-day'); ?>

  <!-- Table of posts /-->
<?php get_template_part('library/framework/blocks/taxonomy/list-books'); ?>

  <!-- Las books /-->
<?php get_template_part('library/framework/blocks/taxonomy/last-books'); ?>

<?php get_footer(); ?>